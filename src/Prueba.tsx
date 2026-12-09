import { Film } from "lucide-react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Video de prueba de 5 segundos: confirma que el render a MP4 funciona.
export const Prueba: React.FC<{ titulo: string }> = ({ titulo }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const entrada = spring({ frame, fps, config: { damping: 200 } });
  const icono = spring({ frame: frame - 10, fps, config: { damping: 12 } });
  const linea = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const salida = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const fondo = interpolate(frame, [0, durationInFrames], [0, 40]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% ${30 + fondo}%, #1f2a44 0%, #0b0d12 70%)`,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Inter, Helvetica, Arial, sans-serif",
        color: "#f5f3ee",
        opacity: salida,
      }}
    >
      <Sequence from={10}>
        <Audio src={staticFile("audio/prueba-voz.wav")} />
      </Sequence>
      <div
        style={{
          transform: `scale(${icono}) rotate(${(1 - icono) * -45}deg)`,
          marginBottom: 60,
        }}
      >
        <Film size={180} strokeWidth={1.5} color="#e8b04a" />
      </div>
      <div
        style={{
          fontSize: 130,
          fontWeight: 800,
          letterSpacing: -4,
          transform: `translateY(${(1 - entrada) * 120}px)`,
          opacity: entrada,
        }}
      >
        {titulo}
      </div>
      <div
        style={{
          height: 6,
          width: 520 * linea,
          background: "#e8b04a",
          borderRadius: 3,
          marginTop: 40,
        }}
      />
      <div style={{ fontSize: 48, marginTop: 40, opacity: linea }}>
        Render de prueba · 5 s · 30 fps
      </div>
    </AbsoluteFill>
  );
};
