Page({
  data: {
    test: false,
    customStyle: 'display: block;margin-bottom: 15px;',
    ButtoncustomStyle: 'color:red;width:120px;height:40px;border:2px #9999FF dashed;hairline:3px'
  },
  onReady() {
    console.log('onReady...');
    const child = this.selectComponent('#defaultBtn');
    console.log(child);
  },
  defaultTap() {
    ma.showToast({
      title: '点击默认按钮',
      duration: 2000
    });
  }
});
