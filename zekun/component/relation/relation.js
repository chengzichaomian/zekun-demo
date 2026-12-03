const i18n = getI18nInstance();
Component({
  properties: {
    detail: {
      type: Object,
      value: {},
      observer: 'observerShow',
    },
    abc: {
      type: String,
      value: '',
    },
  },
  data: {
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
  },
  relations: {
    '../relationItem/relationItem': {
      type: 'child', // 关联的目标节点应为子节点
      linked: function (target) {
        console.log(target, 'parent');
        // 每次有relationItem被插入时执行，target是relationItem节点实例对象，触发在relationItem attached生命周期之后
      },
      linkChanged: function (target) {
        console.log(target, 'parent', 'linkChanged');
        // 每次有relationItem被移动后执行，target是relationItem节点实例对象，触发在relationItem moved生命周期之后
      },
      unlinked: function (target) {
        console.log(target, 'parent', 'unlinked');
        // 每次有relationItem被移除时执行，target是该节点实例对象，触发在该组件detached生命周期之后
      },
    },
    '../relationChild/relationChild': {
      type: 'descendant', // 关联的目标节点应为子孙节点
      linked: function (target) {
        console.log(target, 'ancestor');
        // 每次有relationChild被插入时执行，target是该节点实例对象，触发在该组件attached生命周期之后
      },
      linkChanged: function (target) {
        // 每次有relationChild被移动后执行，target是该节点实例对象，触发在该组件moved生命周期之后
        console.log(target, 'ancestor', 'linkChanged');
      },
      unlinked: function (target) {
        console.log(target, 'ancestor', 'unlinked');
        // 每次有relationChild被移除时执行，target是该节点实例对象，触发在该组件detached生命周期之后
      },
    },
  },
  attached() {
    console.log('relation attached');
  },
  methods: {
    getNodes: function () {
      // 获取这个关系所对应的所有关联关系
      const nodes = this.getRelationNodes('../relationChild/relationChild');
      console.log('nodes *****', nodes);
    },
    observerShow: function (value, oldValue) {
      if (value !== oldValue) {
        console.log(value, oldValue);
      }
    },
  },
});
