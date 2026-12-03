var pageObject = {
  data: {
    detail: {
      test: '',
      test1: 'tesdt',
    },
    count: 0,
    propTest: 'properties',
  },
  onMyEvent: function (e) {
    e.detail; // 自定义组件触发事件时提供的detail对象
    this.setData({
      detail: '自定义事件未使用时不执行，页面不报错',
    });
    console.log('detail:', this.data.detail);
  },
  showSlot: function (e) {
    this.setData({
      detail: { test: 'slot场景的绑定事件生效' },
    });
    console.log('showSlot', this.data.detail);
  },
  clickButton: function (e) {
    this.setData({
      detail: { test: 'ppppp' },
      propTest: '788990',
    });
    console.log('父组件调用子组件方法');
    console.log('父组件本身的setData:', this.data.detail);
    this.testSelectComponent('????');
    const detail = this.selectComponent('#test1');
    detail.testSelectComponent('test12345');
  },
  clickSelf: function () {
    this.setData({
      detail: 'a223333',
    });
    console.log('没有父子通信:', this.data.detail);
  },
};

Page(pageObject);
