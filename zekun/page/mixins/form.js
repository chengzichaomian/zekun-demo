const uiMixins = {
  // 通用的input类表单事件处理
  bindFormInput(event) {
    const { targetObj, targetProp, inputConfig } = event.currentTarget.dataset;
    const { value } = event.detail;
    const { type = 'text' } = inputConfig;
    // 根据输入框组件的类型声明转换值类型
    const transformedValue = this.getTransformedFormValue(value, type);
    // 更新目标对象的数据
    // 没有目标对象，则直接更新到data中
    if (!targetObj) {
      this.setData({
        [targetProp]: transformedValue
      });
      return;
    }
    this.setData({
      [targetObj]: {
        ...this.data[targetObj],
        [targetProp]: transformedValue
      }
    });
  },
  // 通用的radio类表单事件处理
  handleFormRadioChange(event) {
    const { targetObj, targetProp } = event.currentTarget.dataset;
    const { value } = event.detail;
    if (!targetObj) {
      this.setData({
        [targetProp]: value
      });
      return;
    }
    this.setData({
      [targetObj]: {
        ...this.data[targetObj],
        [targetProp]: value
      }
    });
  },
  // 通用的picker类表单事件处理
  bindFormPickerChangeBySource(event) {
    const { sourceRange, valueIndex, targetObj, targetProp } = event.currentTarget.dataset;
    const index = event.detail.value;
    const value = sourceRange[index];
    if (!targetObj) {
      this.setData({
        [targetProp]: value
      });
      return;
    }
    this.setData({
      [targetObj]: {
        ...this.data[targetObj],
        [targetProp]: value
      },
      [valueIndex]: index
    });
  },
  // 通用的radio类表单事件处理
  handleFormRadioChange(event) {
    const { targetObj, targetProp } = event.currentTarget.dataset;
    const { value } = event.detail;
    if (!targetObj) {
      this.setData({
        [targetProp]: value
      });
      return;
    }
    this.setData({
      [targetObj]: {
        ...this.data[targetObj],
        [targetProp]: value
      }
    });
  },
  // 转换处理表单字段至特定类型
  getTransformedFormValue(value, type) {
    // 空字符串视为undefined
    if (value === '') {
      return undefined;
    }
    // 数字类型
    if (['number', 'digit'].includes(type)) {
      return Number(value);
    }
    return value;
  }
};

module.exports = uiMixins;
