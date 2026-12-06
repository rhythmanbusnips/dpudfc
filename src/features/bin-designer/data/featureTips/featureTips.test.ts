// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { join } from 'node:path';
import { describeFeatureTipClips } from '@/test/featureTipClips';
import { FEATURE_TIPS } from './index';

describeFeatureTipClips(FEATURE_TIPS, join(__dirname, 'clips'));
