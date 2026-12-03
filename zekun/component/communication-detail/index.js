var myBehavior = require('../../behaviors/behavior');
Component({
  behaviors: [myBehavior],
  properties: {
    detail: {
      type: Object,
      value: {},
      public: true,
      observer: '_test',
    },
    propTest: {
      type: String,
      value: '123456',
      observer: function (newValue, oldValue) {
        console.log('new', newValue);
        console.log('old', oldValue);
      },
    },
  },

  data: {
    isDispalyItem: false,
    count: 0,
    list: [
      {
        name: '1',
      },
      {
        name: '2',
      },
      {
        name: '3',
      },
    ],
    text: '点击我触发自定义事件',
  },
  created: function () {
    this.setData({
      text: '点击触发自定义事件',
    });
    console.log('text', this.data.text);
    console.log(this.data.myBehaviorData);
    console.log(this.data.subBehaviorData);
    console.log(1111, this);
    this.myBehaviorMethod();
    this.subBehaviorMethod();
    console.log('component created');
  },
  attached: function () {
    console.log(this.properties.propTest);
    console.log('component attached');
  },
  ready: function () {
    console.log(this.properties.propTest);
    console.log('component ready');
  },
  moved: function () {
    console.log('component moved');
  },
  detached: function () {
    console.log('component detached');
  },
  methods: {
    _test: function (value) {
      console.log('自定义组件的observes', value);
    },
    trigger: function () {
      this.setData({
        list: this.data.list,
        isDispalyItem: true,
      });
      var myEventDetail = {}; // detail对象，提供给事件监听函数
      var myEventOption = {}; // 触发事件的选项
      const i18n = getI18nInstance();
      i18n.mergeLocaleMessage('en-US', { toggle: 'gggggtest' });
      this.triggerEvent('myevent', myEventDetail, myEventOption);
    },
    onMyEvent: function (e) {
      console.log('子组件调用父组件方法');
      e.detail; // 自定义组件触发事件时提供的detail对象
      console.log('子组件传入父组件方法的参数', e.detail);
    },
    onChildMethod: function () {
      if (!this.data.isDispalyItem) {
        console.log('请先展示子组件');
        return;
      }
      const domEle = this.selectComponent('.test_color');
      console.log('子组件元素', domEle);
      console.log('调用第一个子组件的方法');
      domEle[0].testData('成功调用');
    },
    testSelectComponent: function (test) {
      console.log(test);
      console.log('测试自定义组件父组件调用子组件方法');
    },
    tap() {
      const i18n = getI18nInstance();
      i18n.mergeLocaleMessage('en-US', { toggle: 'gggggtest' });
      console.log('自定义组件bindtap事件生效');
    },
    _test(newvalue, oldValue) {
      console.log('component observer');
    },
  },
});
