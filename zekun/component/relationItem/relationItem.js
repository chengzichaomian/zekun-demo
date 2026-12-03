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
      type: 'parent', // 关联的目标节点应为父节点
      linked: function (target) {
        console.log(target, 'item');
        // 每次被插入到relation时执行，target是relation节点实例对象，触发在relationItem attached生命周期之后
      },
      linkChanged: function (target) {
        console.log(target, 'item', 'linkChanged');
        // 每次被移动后执行，target是relation节点实例对象，触发在moved生命周期之后
      },
      unlinked: function (target) {
        console.log(target, 'item', 'unlinked');
        // 每次被移除时执行，target是relation节点实例对象，触发在detached生命周期之后
      },
    },
  },
  attached() {
    console.log('relationItem attached');
  },
  methods: {},
});
