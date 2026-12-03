Page({
	data: {
		detail: '',
		detail1: '',
		detail2: '',
		detail3: '',
		detail4: '',
		keyboardHeight: 0,
		buttonBottomMargin: 0, // 新增：用于设置按钮底部边距
	},

	onLoad: function () {
		this.regist(); // 直接注册键盘监听
	},

	onUnload: function () {
		this.unregistAll(); // 页面卸载时注销所有监听
	},

	regist() {
		// 注册键盘高度变化的监听器
		ma.onKeyboardHeightChange(this.keyboardHeightChangeHandler);
	},

	unregist() {
		// 移除键盘高度变化的监听器
		ma.offKeyboardHeightChange(this.keyboardHeightChangeHandler);
	},

	keyboardHeightChangeHandler: function (res) {
		const { height } = res;
		this.setData({
			keyboardHeight: height,
			detail4: `键盘高度为：${height}px`,
			buttonBottomMargin: height, // 增加额外的20px作为安全间距
		});
	},
})