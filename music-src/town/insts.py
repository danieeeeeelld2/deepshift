from eng import *
P=dict(
 harp=lambda:Inst('harp',M+'harp/*.wav',rel=.9),
 flute=lambda:Inst('flute',M+'flute/*.wav',sus=True,rel=.12,octave=1),
 clar=lambda:Inst('clar',V+'Woodwinds/Clarinet/susLong/*_v1_*.wav',sus=True,rel=.12,octave=1),
 bassoon=lambda:Inst('bassoon',V+'Woodwinds/Bassoon/vib/*_v1_*.wav',sus=True,rel=.12,octave=1),
 piano=lambda:Inst('piano',V+'Keys/Upright Nr1/*_pp_*.wav',rel=.3),
 piano2=lambda:Inst('piano2',V+'Keys/Upright Piano/*.wav',rel=.3),
 vla=lambda:Inst('vla',V+'Strings/Viola Section/susvib/*.wav',sus=True,rel=.3,octave=1),
 vln=lambda:Inst('vln',V+'Strings/Violin Section/susVib/*.wav',sus=True,rel=.3,octave=1),
 vc=lambda:Inst('vc',V+'Strings/Cello Section/susvib/*.wav',sus=True,rel=.3,octave=1),
 vlap=lambda:Inst('vlap',V+'Strings/Viola Section/pizz/*.wav',rel=.4,octave=1),
 vlnp=lambda:Inst('vlnp',V+'Strings/Violin Section/Pizz/*_v1_*.wav',rel=.4,octave=1),
 vcp=lambda:Inst('vcp',V+'Strings/Cello Section/pizzT/*_v1_*.wav',rel=.5,octave=1),
 cb=lambda:Inst('cb',V+'Strings/Solo Contrabass/Pizz/*_v1_*.wav',rel=.5,octave=1),
 horn=lambda:Inst('horn',V+'Brass/F Horn/sus/*_v1_*.wav',sus=True,rel=.18,octave=1),
 horn2=lambda:Inst('horn2',V+'Brass/F Horn/sus/*_v2_*.wav',sus=True,rel=.18,octave=1),
 vlasp=lambda:Inst('vlasp',V+'Strings/Viola Section/spic/*_v1_*.wav',rel=.2,octave=1),
 vcsp=lambda:Inst('vcsp',V+'Strings/Cello Section/spic/*_v1_*.wav',rel=.2,octave=1),
 fid=lambda:Inst('fid',V+'Strings/Solo Violin/Arco Vib/*_p.wav',sus=True,rel=.14,octave=0),
 oboe=lambda:Inst('oboe',V+'Woodwinds/Oboe/Vib/*_v1_*.wav',sus=True,rel=.12,octave=1),
 glock=lambda:Inst('glock',V+'Percussion/Glock/*.wav',rel=1.2,octave=1),
 mar=lambda:Inst('mar',V+'Percussion/Marimba/*.wav',rel=.8,octave=1))
E=V+'VSCO 1 Percussion/drums/other/ethnic/giant/hand/EthnicLargeHand_hit_'
DR=dict(
 hand=lambda:Drum('hand',[E+'pp_*.wav',E+'ppp_*.wav',E+'p_*.wav']),
 tap=lambda:Drum('tap',[E+'ppp_*.wav',E+'pp_3.wav',E+'pp_4.wav',E.replace('hit_','brush_')+'1.wav']),
 tamb=lambda:Drum('tamb',[V+'Percussion/Tamb1-Hit_v1_*.wav',V+'Percussion/Tamb1-Shake_v1_*.wav']),
 tri=lambda:Drum('tri',V+'Percussion/Triangle6-Hit_v1_*.wav'),
 swell=lambda:Drum('swell',V+'Percussion/susCymb1-cresc-Median_v1.wav',on=False))
if __name__=='__main__':
    import sys; print(P[sys.argv[1]]().skipped); P[sys.argv[1]]().info()
