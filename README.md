# Associação de Fibromialgia de Arcoverde

Portal institucional interativo em **WebGL (Three.js + Blender 5.3)** para a **Associação de Fibromialgia de Arcoverde (PE)**, inspirado em arquiteturas digitais serenas com arcos, escadarias e reflexos em água.

## Destaques Técnicos

- **Cena 3D autoral (`public/models/santuario.glb`)**: modelada procedimentalmente no Blender 5.3 com portal monumental, colunatas simétricas, escadaria cerimonial, plinto central com o brasão da Associação, laço roxo da fibromialgia e borboletas animadas.
- **Água com reflexão planar em tempo real (`src/webgl/ReflectiveWater.ts`)**: `Reflector` customizado com shader GLSL de ondulações, Fresnel e resposta interativa ao cursor/toque.
- **Atmosfera dinâmica (`src/webgl/SkyAtmosphere.ts`)**: cúpula celeste com transição suave entre 5 ambientes (*Santuário*, *A Associação*, *Equipe Oficial*, *Caminhos* e *Faça Parte*) e partículas luminosas.
- **Equipe Oficial (`src/components/TeamSection.tsx`)**: apresentação de **Dra. Roberta Lima** (Fisioterapeuta Oficial) e **Dr. Mozart** (Nutricionista Oficial), com visualização dos cards oficiais.
- **Responsivo para Mobile**: câmera 3D adaptativa para telas verticais, navegação por deslize horizontal (swipe), barra rápida de seções e áreas seguras (`100dvh`).

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build de Produção

```bash
npm run build
npm run lint
```
