const i18n = getI18nInstance();
Component({
  properties: {
    item: {
      type: Object,
      value: {},
    },
  },
  data: {
    count: 0,
  },
  relations: {
    '../relation/relation': {
      type: 'ancestor', // 关联的目标节点应为祖先节点
      linked: function (target) {
        console.log(target, 'child');
        // 每次被插入到relation时执行，target是relation节点实例对象，触发在attached生命周期之后
      },
      linkChanged: function (target) {
        // 每次被移动后执行，target是relation节点实例对象，触发在moved生命周期之后
      },
      unlinked: function (target) {
        console.log(target, 'child', 'unlinked');
        // 每次被移除时执行，target是relation节点实例对象，触发在detached生命周期之后
      },
    },
  },
  attached() {
    console.log('relationChild attached');
  },
  methods: {},
});
