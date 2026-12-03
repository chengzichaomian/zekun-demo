var subBehavior = require('./subBehavior');

module.exports = Behavior({
  behaviors: [subBehavior],
  properties: {
    myBehaviorProperty: {
      type: String,
      value: 'behavior property',
      observer: '_test',
    },
  },
  data: {
    myBehaviorData: '我是behavior',
  },
  created: function () {
    this.setData({
      myBehaviorData: '我是behavior 更新',
    });
    console.log(this.data.myBehaviorData);
    console.log('myBehavior created');
  },
  attached: function () {
    console.log('myBehavior attached');
  },
  ready: function () {
    console.log('myBehavior ready');
  },
  moved: function () {
    console.log('myBehavior moved');
  },
  detached: function () {
    console.log('myBehavior detached');
  },
  methods: {
    myBehaviorMethod: function () {
      console.log('myBehaviorMethod');
    },
    _test() {
      console.log('behavior observer');
    },
  },
});
