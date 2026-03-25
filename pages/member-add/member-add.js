// 新增会员
const api = require('../../utils/api');

Page({
  data: {
    form: {
      name: '',
      phone: '',
      level: '普通',
      tags: ''
    },
    levels: ['普通', 'VIP', '超级VIP'],
    levelIndex: 0
  },

  onNameChange(e) {
    this.setData({
      'form.name': e.detail.value
    });
  },

  onPhoneChange(e) {
    this.setData({
      'form.phone': e.detail.value
    });
  },

  onLevelChange(e) {
    const index = e.detail.value;
    this.setData({
      levelIndex: index,
      'form.level': this.data.levels[index]
    });
  },

  onTagsChange(e) {
    this.setData({
      'form.tags': e.detail.value
    });
  },

  async save() {
    const { name, phone, level, tags } = this.data.form;

    // 验证表单
    if (!name.trim()) {
      wx.showToast({
        title: '请输入会员名字',
        icon: 'none'
      });
      return;
    }

    if (!phone.trim()) {
      wx.showToast({
        title: '请输入手机号',
        icon: 'none'
      });
      return;
    }

    // 验证手机号格式
    if (!/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({
        title: '手机号格式不正确',
        icon: 'none'
      });
      return;
    }

    try {
      // 构建标签字符串
      let memberTags = '新客';
      if (level === 'VIP') {
        memberTags = '新客 | VIP';
      } else if (level === '超级VIP') {
        memberTags = '新客 | 超级VIP';
      }
      
      // 如果用户输入了标签，添加到标签字符串
      if (tags.trim()) {
        memberTags = memberTags + ' | ' + tags.trim();
      }

      // 调用 API 保存会员
      const result = await api.post('/members', {
        name: name.trim(),
        phone: phone.trim(),
        level: level,
        tags: memberTags,
        joinDate: new Date().toISOString().split('T')[0]
      });

      wx.showToast({
        title: '保存成功',
        icon: 'success'
      });

      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    } catch (err) {
      console.error('保存失败:', err);
      wx.showToast({
        title: '保存失败，请重试',
        icon: 'none'
      });
    }
  }
})
