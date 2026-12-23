import sys; sys.path.insert(0,'/home/claude/exp/teeth-and-neon/studio'); import band as B,numpy as np,songs
sec=songs.sec; c='Dadd9 Bm7 Gmaj7 A'
gr=dict(kick='x...x...x...x...',clap='....x.......x...',hat='..x...x...x...x.',shaker='xoxoxoxoxoxoxoxo')
T=dict(id='ys',bpm=120,key=62,scale='major',low=31,duck=.6,pump=.12,hall=2,ring=3,form=[
 sec('hero',2,'Dadd9 Bm7',arp=[('pluck','1.2.3.4.3.2.3.4.',dict(vol=.9,lo=62))],drums=dict(shaker='x.x.x.x.x.x.x.x.',snap='............x...'),pad=.5,fx='rise'),
 sec('yield',3,'Gmaj7 A Bm7',drums=dict(kick='x...x...x...x...',snap='....x.......x...',shaker='xoxoxoxoxoxoxoxo'),bass=[('slap','x..x..x.x..x..x.')],arp=[('pluck','1.2.3.4.3.2.3.4.',dict(vol=.8,lo=62))],pad=.4,fx='crash'),
 sec('one',1,'A',drums=dict(clap='x...x...x.x.xxxx'),pad=.8,fx='rise roll',stop=14),
 sec('many',2,'Dadd9 Bm7',drums=dict(gr,ohat='..x...x...x...x.'),bass=[('reese','x.xxx.xxx.xxx.xx')],play=[('saw','x-.x-.x-x-.x-.x-',dict(vol=1))],tune=[('lead',"x---x---x-x-x--- x---x---x-------","5 6 1' 7 5 6 5 3",dict(vol=.6))],arp=[('bell','1.2.3.4.3.2.3.4.',dict(vol=.6))],fx='crash boom'),
 sec('team',3,'Gmaj7 A Bm7',drums=dict(kick='x..x..x...x.....',snap='....x.......x...',hat='x.x.x.x.x.x.x.x.'),bass=[('slap','x..x..x.x..x..x.')],play=[('ep','x-----x---x-----')],arp=[('bell','1...3...2...4...',dict(vol=.7))],fx='crash'),
 sec('steps',2,'Gmaj7 A',drums=gr,bass=[('slap','x..x..x.x..x..x.')],arp=[('pluck','1.2.3.4.3.2.3.4.',dict(vol=.9,lo=62))],play=[('saw','x-----x-----x---',dict(vol=.6))],fx='crash'),
 sec('merge',1,'Bm7',drums=dict(clap='x...x...x.x.xxxx'),pad=1,fx='rise rev',stop=14),
 sec('more',1,'Gmaj7',arp=[('bell','1.2.3.4.3.2.3.4.',dict(vol=1))],pad=1,padsound='choir',fx='boom crash rev'),
 sec('dark',2,'Bm7 A',drums=dict(soft='x.......x.......',rim='....x.......x...'),bass=[('sub','x---------------')],arp=[('pluck','1..2..3.1..2..4.',dict(vol=.7,lo=62))],fx='fall rise'),
 sec('logo',1,'Dadd9',drums=dict(crash='x...............'),bass=[('sub','x---------------')],play=[('saw','x---------------',dict(vol=1)),('piano','x---------------',dict(root=1))],arp=[('bell','1.2.3.4.3.2.3.4.',dict(vol=.8))],pad=1,fx='boom')])
x,_=B.render(T); n=38*B.SR; x=x[:n] if len(x)>=n else np.pad(x,((0,n-len(x)),(0,0)))
def tick(t,v=.05,m=88): y=B.bell(m,.1)[:9000]*np.linspace(1,0,9000); i=int(t*B.SR); x[i:i+9000]+=y[:,None]*v
for i in range(29): tick(.2+i*.0276,.012,96)
for t,m in ((23,86),(23.75,90),(24.5,93)): tick(t,.09,m); tick(t+.08,.07,m+5)
for i,t in enumerate((17.4,18.05)): tick(t,.09,81+i*5)
for t in (19.75,19.95): y=B.scream(57,.12); i=int(t*B.SR); x[i:i+len(y)]+=y[:,None]*.05
for i in range(15): tick(32.2+i*.053,.02,91)
y=B.master(x,-12.5); y[-int(.6*B.SR):]*=np.linspace(1,0,int(.6*B.SR))[:,None]; import soundfile as sf; sf.write('s.wav',y,B.SR); print(B.loud(y),B.bands(y))
