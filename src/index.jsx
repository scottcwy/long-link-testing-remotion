import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Composition, registerRoot, staticFile, useCurrentFrame, useDelayRender} from 'remotion';
import {prepareArtwork} from './assets';
import {Scene} from './Scene';

function LongLinkTesting() {
  const frame = useCurrentFrame();
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender('Loading typography and collage artwork'));
  useEffect(() => {
    prepareArtwork().then(() => continueRender(handle)).catch(cancelRender);
  }, [handle, continueRender, cancelRender]);
  return <AbsoluteFill style={{backgroundColor:'#c9c9c9'}}>
    <Scene frame={frame}/>
    <Audio src={staticFile('narration.m4a')}/>
  </AbsoluteFill>;
}

const Root = () => <Composition id="LongLinkTesting" component={LongLinkTesting}
  width={1920} height={1080} fps={30} durationInFrames={240}/>;
registerRoot(Root);
