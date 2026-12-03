const recorderManager = ma.getRecorderManager();
const format = (res) => JSON.stringify(res, null, 4);
// 监听器
const listeners = {
  stop: {
    toast: () => {
      ma.showToast({
        title: '录音结束',
        icon: 'success',
        duration: 2000
      });
    },
    logger: (res) => {
      console.log({ res });
    }
  }
};
Page({
  data: {
    filePath: '',
    info: ''
  },
  onLoad() {
    recorderManager.onStart(() => {
      ma.showToast({
        title: '录音开始',
        icon: 'success',
        duration: 2000
      });
    });
    recorderManager.onStop(listeners.stop.toast);
    recorderManager.onStop(listeners.stop.logger);
    recorderManager.onStop((res) => {
      this.setData({
        info: format(res),
        filePath: res.tempFilePath
      });
    });
    recorderManager.onPause(() => {
      ma.showToast({
        title: '录音暂停',
        icon: 'success',
        duration: 2000
      });
    });
    recorderManager.onResume(() => {
      ma.showToast({
        title: '录音继续',
        icon: 'success',
        duration: 2000
      });
    });
    recorderManager.onError((err) => {
      console.log({ err });
      this.setData({
        info: format(err)
      });
    });
    recorderManager.onError(() => {
      ma.showToast({
        title: '录音出错',
        icon: 'error',
        duration: 2000
      });
    });
  },
  recorderStart() {
    const { duration, numberOfChannels, sampleRate, encodeBitRate } = this.data;
    const params = { duration, numberOfChannels, sampleRate, encodeBitRate };
    console.log({ startParams: params });
    recorderManager.start(params);
  },
  recorderPause() {
    recorderManager.pause();
  },
  recorderResume() {
    recorderManager.resume();
  },
  recorderStop() {
    recorderManager.stop();
  },
  clearListeners() {
    // 不传递listener，清楚所有监听
    recorderManager.offStart();
    recorderManager.offPause();
    recorderManager.offResume();
    // 仅清除toast；
    recorderManager.offStop(listeners.stop.toast);
  },
  playVoice() {
    const { filePath, playDuration: duration } = this.data;
    console.log({ playParams: { filePath, duration } });
    ma.playVoice({
      filePath,
      duration,
      success: (res) => {
        console.log({ res });
        this.setData({
          info: format(res)
        });
      },
      fail: (err) => {
        console.log({ err });
        this.setData({
          info: format(err)
        });
      }
    });
  },
  stopVoice() {
    ma.stopVoice({
      success: (res) => {
        console.log({ res });
        this.setData({
          info: format(res)
        });
      },
      fail: (err) => {
        console.log({ err });
        this.setData({
          info: format(err)
        });
      }
    });
  }
});
