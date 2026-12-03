Component({
  properties: {
    item: {
      type: Object,
      value: {}
    }
  },
  data: {
   count: 0
  },
  methods: {
    addCount: function () {
      this.setData({
        count: this.data.count + 3
      })
    }
  }
});
