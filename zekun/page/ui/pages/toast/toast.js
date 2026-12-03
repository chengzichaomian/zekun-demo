Page({
  data: {
    currentType: '',
    loadingTime: 3,
    duration: 4000,
    toastList: [
      {
        title: '基础用法',
        options: [
          {
            name: '文字提示',
            type: 'text',
          },
          {
            name: 'html提示',
            type: 'html',
          },
          {
            name: '加载提示',
            type: 'loading',
          },
          {
            name: '成功提示',
            type: 'success',
          },
          {
            name: '失败提示',
            type: 'fail',
          },
        ],
      },
      {
        title: '动态更新提示',
        options: [
          {
            name: '动态更新提示',
            type: 'changing',
          },
        ],
      },
    ],
  },
  selectToast(e) {
    this.setData({
      currentType: e.currentTarget.dataset.type,
    });
    if (e.currentTarget.dataset.type === 'changing') {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          this.setData({
            loadingTime: 3 - i,
          });
        }, i * 1000);
      }
    }
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
  onShareAppMessage() {
    return {
      title: '',
    };
  },
});
