// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// @vitest-environment node
import { runScenarios } from './__kernel-tests__/scenarioRunner';
import { slottedVariations } from './scenarios/slotted';

runScenarios(slottedVariations);
