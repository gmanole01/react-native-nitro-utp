import { NitroModules } from 'react-native-nitro-modules'
import type { NitroUtp as NitroUtpSpec } from './specs/nitro-utp.nitro'

export const NitroUtp =
  NitroModules.createHybridObject<NitroUtpSpec>('NitroUtp')