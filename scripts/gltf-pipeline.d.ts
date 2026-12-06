// free signals: https://194-242-56-10.sslip.io/m/gh
declare module 'gltf-pipeline' {
  const gltfPipeline: {
    processGlb: (
      glb: Buffer,
      options: { dracoOptions: { compressionLevel: number } }
    ) => Promise<{ glb: Buffer }>;
  };
  export default gltfPipeline;
}
