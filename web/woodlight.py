import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io.wavfile import write
r=44100
N=r*40
song=np.zeros((N,2))
rng=np.random.default_rng(4821)
def noise(n,lo,hi):
 x=sosfilt(butter(2,[lo,hi],fs=r,btype='bandpass',output='sos'),rng.standard_normal(n))
 return x/np.std(x)
def put(s,x,pan=0):
 i=round(r*s)%N; v=x[:,None]*np.sqrt([(1-pan)/2,(1+pan)/2])
 song[i:min(N,i+len(v))]+=v[:N-i]
 if i+len(v)>N:song[:i+len(v)-N]+=v[N-i:]
def note(s,m,v=1,pan=0,kind='koto',dur=1):
 t=np.arange(int(r*(dur+1.6 if kind=='flute' else 4.2)))/r
 freq=440*2**((m-69)/12)
 a=np.zeros_like(t)
 if kind=='flute':
  phase=2*np.pi*freq*(t+.00072*np.exp(-t*35)+.00012*np.sin(31*t)*np.minimum(1,t*2))
  a=(np.sin(phase)+.17*np.sin(phase*2+.2)+.065*np.sin(phase*3)+.036*noise(len(t),1000,3900))
  a*=.31*(1-np.exp(-t*6))**2*np.exp(-np.maximum(0,t-dur)*5)*(1+.045*np.sin(t*27))
 elif kind=='bass':
  a=(np.sin(t*freq*2*np.pi)+.33*np.sin(t*freq*4*np.pi)+.12*np.sin(t*freq*6*np.pi))
  a*=.66*(1-np.exp(-t*32))*np.exp(-1.35*t)
 else:
  for h in range(1,13):
   if freq*h>15000:break
   mag=np.sin(np.pi*.19*h)/h**1.2
   phase=2*np.pi*h*freq*(t*(1+0.000055*h*h)+.00044*(1-np.exp(-t*27)))
   a+=mag*np.sin(phase+.06*h)*np.exp(-t*(1.95+.45*h+freq/1600))
  a+=.078*noise(len(t),850,5500)*np.exp(-t*92)
  a*=(1-np.exp(-t*630))
 put(s,v*a,pan)
def hit(s,vol,high=False):
 t=np.arange(round(.65*r))/r
 if high:
  a=(np.sin(2*np.pi*870*t)+.43*np.sin(2*np.pi*1376*t)+.45*noise(len(t),950,4700))*np.exp(-t*63)
 else:
  a=np.sin(2*np.pi*(79*t+1.25*(1-np.exp(-t*45))))*np.exp(-t*10)+.07*noise(len(t),80,470)*np.exp(-t*22)
 put(s,a*vol*(1-np.exp(-t*800)),.23 if high else 0)
# Four-beat phrases on a slow pulse. Plucked accents mark the cuts.
for j,(root,ch) in enumerate([(38,[50,57,62,64]),(34,[53,57,62,65]),(36,[48,55,60,64]),(33,[52,57,60,64]),(34,[50,53,57,62]),(36,[48,55,60,64]),(33,[45,52,57,62]),(38,[50,57,62,69])]):
 s=j*4
 note(s,root,.57,0,'bass')
 if j!=7:note(s+2,root+7,.37,-.15,'bass')
 for k,i in enumerate([0,1,2,1,3,2,1,2]):
  if j==7 and k>3:continue
  if j==0 and k in [3,5]:continue
  note(s+k*.5+.014*(k%2),ch[i],(.38 if k%2==0 else .25),-.34+.04*i)
 hit(s,.25)
 if j not in (0,7):
  hit(s+2,.18)
  for b in [.5,1.5,2.5,3.5]:hit(s+b,.06,True)
for s,m,v in [(0,69,.86),(.75,72,.45),(1,74,.83),(2,76,.6),(2.5,74,.47),(3.5,69,.68),(4.5,65,.46),(5,62,.76),(6.5,65,.72),(7.25,67,.4),(7.5,69,.53),(8,72,.84),(9,76,.38),(9.5,79,.7),(10.5,76,.5),(11,72,.75),(11.75,69,.38),(12.5,76,.73),(13,72,.45),(13.5,69,.48),(14,65,.77),(15.5,62,.49),(16,69,.8),(17,72,.54),(17.5,69,.4),(18,74,.81),(19,77,.54),(19.5,76,.38),(20,72,.8),(20.5,67,.58),(21,64,.43),(22,67,.64),(22.5,72,.43),(23.5,76,.74),(24,72,.41),(25,69,.78),(25.75,64,.48),(26.5,62,.71),(27.5,57,.44),(28,62,.74),(28.5,69,.54),(29,74,.71),(30,81,.34)]:
 note(s,m,v,.18)
for s,m,d in [(1,62,1.6),(4,65,1.2),(6,69,1.4),(8,67,2.1),(10.5,64,.93),(12,60,1.3),(14,62,1.67),(16,65,1.43),(18,69,1.38),(20,67,1.4),(22,64,1.2),(24,60,1.32),(26,57,1.23),(28,62,2.48)]:
 note(s+.06,m,.68,.07,'flute',d)
for s in [3.5,5,6.5,8,9.5,11,12.5,14,16,18,20,23.5,25,26.5,28]:hit(s,.11,True)
# Eight-second pickup for the plain shade and dimension changes.
for s,root,notes in [(32,38,[50,57,62,65]),(36,36,[48,55,60,64])]:
 note(s,root,.56,-.1,'bass')
 note(s+2,root+7,.32,.1,'bass')
 for k,i in enumerate([0,1,2,1,3,2,1,2]):
  note(s+k*.5,notes[i],.32 if k%2==0 else .21,-.32)
 hit(s,.21)
for s,m in [(32,74),(33,69),(33.5,65),(34,62),(35.5,65),(36,67),(37,72),(38,76),(39,72),(39.5,67)]:
 note(s,m,.65,.22)
for s in [34,36,38]:hit(s,.10,True)
note(32.08,62,.54,.05,'flute',2.45)
note(36.1,64,.53,.08,'flute',2.1)
for c in range(2):
 t=np.arange(int(r*2.85))/r
 ir=noise(len(t),140,5100)*np.exp(-2.5*t)*(1-np.exp(-8*t))
 ir[:int(.023*r)]=0
 ir*=.40/np.linalg.norm(ir)
 wet=fftconvolve(song[:,c],ir)
 song[:,c]+=wet[:N]
 song[:len(wet)-N,c]+=wet[N:]
song=np.roll(song,r*8,axis=0)
song=np.tanh(song*.96)
song*=.83/np.max(abs(song))
print('stereo peak, RMS',np.max(abs(song)),np.std(song))
write('song.wav',r,np.round(song*32767).astype('int16'))
