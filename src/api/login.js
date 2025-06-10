import request from '@/utils/request'

// 登录方法
export function login(username, password, code, uuid,identity) {
  const data = {
    username,
    password,
    code,
    uuid,
    identity
  }
  return request({
    url: '/system/account/login',
    headers: {
      isToken: false,
      repeatSubmit: false
    },
    method: 'post',
    data: data
  })
}

// 注册方法
export function register(data) {
  return request({
    url: '/system/user/addAgency',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}
// 编辑机构
export function editAgency(data) {
  return request({
    url: `/system/user/editAgency`,
    method: 'put',
    data: data
  })
}

// 获取用户详细信息
export function getInfo() {
  return request({
    url: '/system/account/getInfo',
    method: 'get'
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/system/account/logout',
    method: 'post'
  })
}

// 获取验证码
export function getCodeImg() {
  return request({
    url: '/system/captcha/captchaImage',
    headers: {
      isToken: false
    },
    method: 'get',
    timeout: 20000
  })
}

// 获取字典
export function getDict(type) {
  return request({
    url: '/system/dictType/getDictDataByType',
    headers: {
      isToken: false
    },
    method: 'get',
    params: type
  })
}

// 删除图片
export function delPic(path) {
  return request({
    url: '/system/common/removeFile',
    headers: {
      isToken: false
    },
    method: 'delete',
    params: path,
    timeout: 20000
  })
}

// 校验用户名
export function checkUserName(data) {
  return request({
    url: '/system/user/checkUserNameUnique',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 校验手机号
export function checkPhone(data) {
  return request({
    url: '/system/user/checkPhoneUnique',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}
