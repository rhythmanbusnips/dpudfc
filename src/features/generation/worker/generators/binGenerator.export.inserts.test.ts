// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// @vitest-environment node
import { runExportIntegrity } from './__kernel-tests__/exportIntegrityRunner';
import { inserts, multipleInserts } from './scenarios/inserts';

runExportIntegrity([...inserts, ...multipleInserts]);
