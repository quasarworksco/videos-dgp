import { Composition } from "remotion";
import { Prueba } from "./Prueba";
import { Anuncio, duracionTotal, GUIONES } from "./videos/Anuncio";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {GUIONES.map((g) => (
        <Composition
          key={g.id}
          id={`v${g.id}`}
          component={Anuncio}
          durationInFrames={duracionTotal(g)}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ id: g.id }}
        />
      ))}
      <Composition id="Prueba" component={Prueba} durationInFrames={150} fps={30} width={1080} height={1920} defaultProps={{ titulo: "Videos DGP" }} />
    </>
  );
};
