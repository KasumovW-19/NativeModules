import Foundation
import AVFoundation

@objc(Torch)
class Torch: NSObject {

  @objc
  func isAvailable(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    let device = AVCaptureDevice.default(for: .video)
    resolve(device?.hasTorch ?? false)
  }

  @objc
  func setEnabled(_ enabled: Bool, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
    guard let device = AVCaptureDevice.default(for: .video), device.hasTorch else {
      resolve(())
      return
    }

    do {
      try device.lockForConfiguration()
      if enabled {
        try device.setTorchModeOn(level: AVCaptureDevice.maxAvailableTorchLevel)
      } else {
        device.torchMode = .off
      }
      device.unlockForConfiguration()
      resolve(())
    } catch {
      reject("TORCH_ERROR", "Failed to set torch", error)
    }
  }

  @objc
  static func requiresMainQueueSetup() -> Bool {
    return false
  }
}
