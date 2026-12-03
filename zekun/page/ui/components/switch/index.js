"use strict";

var _component = require("../common/component");
(0, _component.MaComponent)({
  field: true,
  properties: {
    checked: null,
    loading: Boolean,
    disabled: Boolean,
    activeColor: String,
    inactiveColor: String,
    size: {
      type: String,
      value: '30px'
    },
    activeValue: {
      type: null,
      value: true
    },
    inactiveValue: {
      type: null,
      value: false
    }
  },
  methods: {
    onClick() {
      const {
        activeValue,
        inactiveValue,
        disabled,
        loading
      } = this.data;
      if (disabled || loading) {
        return;
      }
      const checked = this.data.checked === activeValue;
      const value = checked ? inactiveValue : activeValue;
      this.triggerEvent('change', value);
    }
  }
});