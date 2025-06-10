import request from '@/utils/request'

// 监管用户分页
export function getMonitorList(params) {
  return request({
    url: '/system/user/monitorList',
    method: 'get',
    params: params
  })
}

// 新增
export function addMonitor(data) {
  return request({
    url: '/system/user/addMonitor',
    method: 'post',
    data: data
  })
}

// 修改
export function editMonitor(data) {
  return request({
    url: '/system/user/editMonitor',
    method: 'put',
    data: data
  })
}

// 机构用户分页
export function getAgencyList(params) {
  return request({
    url: '/system/user/agencyList',
    method: 'get',
    params: params
  })
}

// 机构用户详情
export function getAgencyById(params) {
  return request({
    url: '/system/agency/getAgencyById',
    method: 'get',
    params: params
  })
}

// 审批状态
export function changeApprove(data) {
  return request({
    url: '/system/user/changeApprove',
    method: 'post',
    data: data
  })
}

// 用户状态
export function changeStatus(data) {
  return request({
    url: '/system/user/changeStatus',
    method: 'post',
    data: data
  })
}

// 删除
export function delMonitor(id) {
  return request({
    url: '/system/user/remove/'+id,
    method: 'delete'
  })
}

// 修改密码
export function resetUserPwd(data) {
  return request({
    url: '/system/user/resetUserPwd',
    method: 'put',
    data: data
  })
}

// 专家用户分页
export function getExpertList(params) {
  return request({
    url: '/system/user/expertList',
    method: 'get',
    params: params
  })
}


// 新增
export function addExpert(data) {
  return request({
    url: '/system/user/addExpert',
    method: 'post',
    data: data
  })
}

// 修改
export function editExpert(data) {
  return request({
    url: '/system/user/editExpert',
    method: 'put',
    data: data
  })
}
// 获取用户详情
export function getUserById(params) {
  return request({
    url: '/system/user/getUserById',
    method: 'get',
    params: params
  })
}
