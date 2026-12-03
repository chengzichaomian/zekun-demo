Page({
  data: {
    currentId: 0,
    popupList: [
      {
        title: '基础用法',
        options: [
          {
            name: '展示弹出层',
            id: 1,
          },
        ],
      },
      {
        title: '弹出位置',
        options: [
          {
            name: '顶部弹出',
            id: 2,
          },
          {
            name: '底部弹出',
            id: 3,
          },
          {
            name: '左侧弹出',
            id: 4,
          },
          {
            name: '右侧弹出',
            id: 5,
          },
        ],
      },
      {
        title: '关闭图标',
        options: [
          {
            name: '关闭图标',
            id: 6,
          },
          {
            name: '自定义图标',
            id: 7,
          },
          {
            name: '图标位置',
            id: 8,
          },
        ],
      },
      {
        title: '圆角弹窗',
        options: [
          {
            name: '圆角弹窗',
            id: 9,
          },
        ],
      },
    ],
  },
  hideBasic() {
    this.setData({
      currentId: 0,
    });
  },
  selectPopup(e) {
    this.setData({
      currentId: e.currentTarget.dataset.id,
    });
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
