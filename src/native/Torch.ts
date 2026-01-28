import { NativeModules } from 'react-native'

type TorchModule = {
  setEnabled(enabled: boolean): Promise<void>
  isAvailable(): Promise<boolean>
}

const { Torch } = NativeModules as { Torch: TorchModule }

export const torch = {
  setEnabled: (enabled: boolean) => Torch.setEnabled(enabled),
  isAvailable: () => Torch.isAvailable(),
}
