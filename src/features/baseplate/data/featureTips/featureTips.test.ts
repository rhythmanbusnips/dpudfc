// free signals: https://194-242-56-10.sslip.io/m/gh
import { join } from 'node:path';
import { describeFeatureTipClips } from '@/test/featureTipClips';
import { BASEPLATE_TIPS } from './index';

describeFeatureTipClips(BASEPLATE_TIPS, join(__dirname, 'clips'));
