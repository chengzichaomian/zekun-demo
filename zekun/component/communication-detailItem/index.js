var myBehavior = require('../../behaviors/behavior');
Component({
  behaviors: [myBehavior],
  properties: {
    item: {
      type: Object,
      value: {},
    },
  },
  data: {
    count: 0,
  },
  methods: {
    trigger: function () {
      var myEventDetail = this.properties.item; // detail对象，提供给事件监听函数
      var myEventOption = { bubbles: false }; // 触发事件的选项
      console.log('eeeeeeeee');
      this.triggerEvent('myevent', myEventDetail, myEventOption);
    },
    testData: function (test) {
      console.log(test);
    },
  },
});
