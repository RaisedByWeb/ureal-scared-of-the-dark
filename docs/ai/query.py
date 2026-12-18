"""Read Ureal's public music archive locally or from its GitHub Pages URL."""
import argparse,json,re
from decimal import Decimal
from pathlib import Path
from urllib.request import urlopen
BASE='https://raisedbyweb.github.io/ureal-scared-of-the-dark/ai/'

def read_public(arg,timestamp,load):
    data=load('album.json');all_tracks=data['tracks'];tracks=all_tracks
    empty={'scope':'public','count':0,'results':[]}
    if arg.track:tracks=[r for r in tracks if arg.track.casefold() in (r['title'].casefold(),str(r['position']),r['recording_id'].casefold())]
    if arg.version:tracks=[r for r in tracks if r['recording_id']==arg.version]
    if not tracks:return empty
    if arg.action=='album':return {'scope':'public','album':data['album'],'tracks':tracks}
    if arg.action in ('track','version'):
        matches=[r for r in tracks if not arg.value or arg.value.casefold() in (r['title'].casefold(),r['recording_id'].casefold(),str(r['position']))]
        return {'scope':'public','results':matches,'count':len(matches)}
    allowed={r['recording_id'] for r in tracks}
    stories=[x for x in data['annotations'] if x['recording_id'] in allowed]
    def response(matches):return dict(scope='public',count=len(matches),results=matches[arg.offset:arg.offset+arg.limit])
    def chunk(rec,at):
        start=at//5000*5000
        return 'tracks/'+rec['recording_id']+f'/{start:06d}.json'
    if arg.action in ('at','range'):
        if len(tracks)!=1:return empty
        r=tracks[0];t=timestamp(arg.value)
        if arg.action=='range' and not arg.end:raise ValueError('A range needs an exclusive end')
        end=timestamp(arg.end) if arg.action=='range' else t+1
        if not 0<=t<end<=r['duration_ms']:return empty
        paths=[chunk(r,i*5000) for i in range(max(0,t-(250 if arg.action=='at' else 0))//5000,min(r['duration_ms']-1,end-1+(250 if arg.action=='at' else 0))//5000+1)]
        events={x['id']:x for path in paths for x in load(path)['events']}
        overlaps=[x for x in events.values() if x['start_ms']<end and x['end_ms']>t]
        annotations=[x for x in stories if x['start_ms']<end and x['end_ms']>t]
        if arg.action=='range':return {**response(overlaps),'artist_testimony':annotations,'paths':paths}
        sounding=[x for x in overlaps if x['kind'] in ('pitch','phrase','attack') and x['start_ms']<t]
        near=sorted(({**x,'delta_ms':x['start_ms']-t} for x in events.values() if x['kind'] in ('pitch','phrase','attack') and abs(x['start_ms']-t)<=250),key=lambda x:abs(x['delta_ms']))
        context=[x for x in overlaps if x['kind'] in ('window','texture','beat','layers','pitch_classes','reading')]
        text=[x['claim'] for x in sounding if x['kind']=='pitch']
        attacks=[x for x in near if x['kind']=='attack']
        return dict(scope='public',recording_id=r['recording_id'],at_ms=t,count=len(annotations)+len(overlaps),answer=(' '.join(text[:3]) if text else 'No indexed pitch continues through this instant.')+(f" Nearest attack candidate at {attacks[0]['start_ms']/1000:.3f} s." if attacks else ''),already_sounding=sounding,beginnings_within_250ms=near,context=context,artist_testimony=annotations,source_files=paths,methods='methods.json',listen=r['listen'])
    if arg.action in ('story','find','evidence') and data.get('artist_notes_file'):
        notes=load(data['artist_notes_file'])
        def add_notes(prefix,recording_id,blocks):
            for i,block in enumerate(blocks,1):
                stories.append(dict(id=f'{prefix}/{i}',recording_id=recording_id,evidence_type='artist_stated',
                    form='Edited first-person account; English translated from Hebrew',he=block['he'],en=block['en'],
                    source_questions=block['source_questions'],source=data['artist_notes']))
        if not arg.track and not arg.version:
            for section in ('album_notes','listening_notes','mastering'):
                value=notes[section]
                add_notes(section,None,value if isinstance(value,list) else [value])
        for item in notes['tracks']:
            if item['recording_id'] in allowed:
                add_notes(item['recording_id']+'/liner-note',item['recording_id'],item['paragraphs'])
    if arg.action=='story':
        term=arg.value.casefold()
        return response([r for r in stories if term in ' '.join([r['id'],r.get('original',''),r.get('english_rendering',''),r.get('he',''),r.get('en','')]).casefold()])
    if arg.action=='listen':return empty
    graph=load('relationships.json')
    links=[x for x in graph['relationships'] if any(e['recording_id'] in allowed for e in x['endpoints'])]
    if arg.action=='similar':pool=links
    elif arg.action=='evidence':
        pool=stories+links
        for r in tracks:
            if not arg.value.startswith(r['recording_id']+'/'):continue
            idx=load(r['index']);pool.extend(idx['readings']+idx['global_events'])
            tail=arg.value.split('/',1)[1];m=re.fullmatch(r'[a-z_]+-(\d+)(?:-\d+)?',tail)
            if m and int(m[1])<r['duration_ms']:pool.extend(load(chunk(r,int(m[1])))['events'])
        exact={x['id']:x for x in pool+graph['predictions'] if x['id']==arg.value and (not x.get('recording_id') or x['recording_id'] in allowed)}
        if not exact:return empty
        methods=load('methods.json')['methods']
        return response([{**x,'method':methods[x['method_id']]} if 'method_id' in x else x for x in exact.values()])
    elif arg.action=='find':
        pool=stories+links+[x for x in graph['predictions'] if x['recording_id'] in allowed]
        for r in tracks:pool+=load(r['index'])['readings']
    else:return empty
    term=arg.value.casefold();return response([x for x in pool if term in json.dumps(x,ensure_ascii=False).casefold()])

def run(arg,timestamp):
    root=Path(__file__).resolve().parent/'public'
    return read_public(arg,timestamp,lambda rel:json.loads((root/rel).read_text()))

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('action',choices=['album','track','version','at','range','story','find','similar','evidence']);p.add_argument('value',nargs='?',default='');p.add_argument('end',nargs='?')
    p.add_argument('--track');p.add_argument('--version');p.add_argument('--limit',type=int,default=12);p.add_argument('--offset',type=int,default=0);p.add_argument('--remote',action='store_true')
    a=p.parse_args()
    if not 1<=a.limit<=100 or a.offset<0:p.error('limit 1–100, offset ≥0')
    base=Path(__file__).resolve().parent
    def fetch(rel):
        if a.remote:
            with urlopen(BASE+rel,timeout=15) as response:return json.load(response)
        return json.loads((base/rel).read_text())
    def ms(s):
        if not re.fullmatch(r'(?:\d+:)?\d+(?:\.\d{1,3})?',s):raise ValueError('Use seconds or mm:ss.mmm')
        bits=s.split(':')
        if len(bits)==2 and Decimal(bits[1])>=60:raise ValueError('Invalid seconds')
        return int((sum(Decimal(value)*60**i for i,value in enumerate(reversed(bits))))*1000)
    print(json.dumps(read_public(a,ms,fetch),ensure_ascii=False,indent=2))
