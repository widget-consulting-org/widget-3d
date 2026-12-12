'use client';

import { AICore } from './AICore';
import { Constellation } from './Constellation';
import { Constructions } from './Constructions';
import { Expertise } from './Expertise';
import { LazyEnv } from './LazyEnv';
import { MethodGates } from './MethodGates';
import { Monoliths } from './Monoliths';
import { OpenSky } from './OpenSky';
import { Portal } from './Portal';
import { ProductLab } from './ProductLab';

/** Environment components in station order (index = EnvId). Add new ones here. */
const ENV_COMPONENTS = [null, Expertise, AICore, Constructions, MethodGates, ProductLab, Constellation, Monoliths, Portal, OpenSky];

export function Environments() {
  return (
    <>
      {ENV_COMPONENTS.map((Comp, i) =>
        Comp ? (
          <LazyEnv key={i} index={i}>
            <Comp />
          </LazyEnv>
        ) : null,
      )}
    </>
  );
}
