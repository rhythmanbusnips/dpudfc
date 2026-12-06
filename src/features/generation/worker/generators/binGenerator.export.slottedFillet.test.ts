// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// @vitest-environment node
import { runExportIntegrity } from './__kernel-tests__/exportIntegrityRunner';
import { slottedFillet } from './scenarios/slottedFillet';

runExportIntegrity(slottedFillet);
