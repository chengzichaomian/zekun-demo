Page({
  data: {
    placeholderInfo: [
      {
        text: '内容一',
        url: 'default',
      },
      {
        text: '内容二',
        url: 'network',
      },
      {
        text: '内容三',
        url: 'search',
      },
      {
        text: '内容四',
        url: 'https://picsum.photos/64/64',
      },
    ],
    placeholderText: '内容一',
    placeholderUrl: 'default',
  },
  menuChange(res) {
    const targetInfo = this.data.placeholderInfo[res.detail];
    this.setData({
      placeholderText: targetInfo.text,
      placeholderUrl: targetInfo.url,
    });
  },
  onLoad(options) {},
  onReady() {},
  onShow() {},
  onHide() {},
  onUnload() {},
});
