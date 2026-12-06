// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// @vitest-environment node
import { runScenarios } from './__kernel-tests__/scenarioRunner';
import { cutoutSplitPockets } from './scenarios/cutoutSplitPockets';

runScenarios(cutoutSplitPockets);
