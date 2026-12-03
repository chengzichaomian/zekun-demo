module.exports = Behavior({
  behaviors: [],
  properties: {
    subBehaviorProperty: {
      type: String,
      value: 'subBehavior property',
      observer: '_test',
    },
  },
  data: {
    subBehaviorData: '我是subBehavior',
  },
  created: function () {
    this.setData({
      subBehaviorData: '我是subBehavior 更新',
    });
    console.log(this.data.subBehaviorData);
    console.log('subBehavior created');
  },
  attached: function () {
    console.log('subBehavior attached');
  },
  ready: function () {
    console.log('subBehavior ready');
  },
  moved: function () {
    console.log('subBehavior moved');
  },
  detached: function () {
    console.log('subBehavior detached');
  },
  methods: {
    subBehaviorMethod: function () {
      console.log('subBehaviorMethod');
    },
    _test() {
      console.log('subBehavior observer');
    },
  },
});
