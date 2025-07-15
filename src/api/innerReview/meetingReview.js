import request from '@/utils/request'

export function getMeetingsList(query) {
  return request({
    url: '/system/meetings/selectMeetingsList',
    method: 'get',
    params: query
  })
}

export function delMeetingsList(query) {
  return request({
    url: '/system/meetings/deletedMeetings',
    method: 'get',
    params: query
  })
}

export function addMeetingsList(data) {
  return request({
    url: '/system/meetings/saveMeetings',
    method: 'post',
    data: data
  })
}

export function updateMeetingsList(data) {
  return request({
    url: '/system/meetings/updateMeetings',
    method: 'post',
    data: data
  })
}

export function getInternalAuditCheck(query) {
  return request({
    url: '/system/internalAuditCheck/selectInternalAuditCheckList',
    method: 'get',
    params: query
  })
}

export function delInternalAuditCheck(query) {
  return request({
    url: '/system/internalAuditCheck/deletedInternalAuditCheck',
    method: 'get',
    params: query
  })
}

export function addInternalAuditCheck(data) {
  return request({
    url: '/system/internalAuditCheck/saveInternalAuditCheck',
    method: 'post',
    data: data
  })
}

export function updateInternalAuditCheck(data) {
  return request({
    url: '/system/internalAuditCheck/updateInternalAuditCheck',
    method: 'post',
    data: data
  })
}

export function getInternalAuditCheckInfo(query) {
  return request({
    url: '/system/internalAuditCheck/internalAuditCheckInfo',
    method: 'get',
    params: query
  })
}

export function getSelectCorrection(query) {
  return request({
    url: '/system/correction/selectCorrectionList',
    method: 'get',
    params: query
  })
}

export function delSelectCorrection(query) {
  return request({
    url: '/system/correction/delCorrection',
    method: 'get',
    params: query
  })
}

export function addSelectCorrection(data) {
  return request({
    url: '/system/correction/saveCorrection',
    method: 'post',
    data: data
  })
}

export function updateSelectCorrection(data) {
  return request({
    url: '/system/correction/updateCorrection',
    method: 'post',
    data: data
  })
}

export function getSelectInconsistent(query) {
  return request({
    url: '/system/inconsistent/selectInconsistentList',
    method: 'get',
    params: query
  })
}

export function delSelectInconsistent(query) {
  return request({
    url: '/system/inconsistent/deletedInconsistent',
    method: 'get',
    params: query
  })
}

export function addSelectInconsistent(data) {
  return request({
    url: '/system/inconsistent/saveInconsistent',
    method: 'post',
    data: data
  })
}

export function updateSelectInconsistent(data) {
  return request({
    url: '/system/inconsistent/updateCorrection',
    method: 'post',
    data: data
  })
}

export function getSelectMeetings(query) {
  return request({
    url: '/system/managementReview/selectMeetingsList',
    method: 'get',
    params: query
  })
}

export function delSelectMeetings(query) {
  return request({
    url: '/system/managementReview/deletedManagementReview',
    method: 'get',
    params: query
  })
}

export function addSelectMeetings(data) {
  return request({
    url: '/system/managementReview/saveManagementReview',
    method: 'post',
    data: data
  })
}

export function updateSelectMeetings(data) {
  return request({
    url: '/system/managementReview/updateManagementReview',
    method: 'post',
    data: data
  })
}

export function getManagementPlan(query) {
  return request({
    url: '/system/managementPlan/selectManagementPlanList',
    method: 'get',
    params: query
  })
}

export function delManagementPlan(query) {
  return request({
    url: '/system/managementPlan/deletedManagementPlan',
    method: 'get',
    params: query
  })
}

export function addManagementPlan(data) {
  return request({
    url: '/system/managementPlan/saveManagementPlan',
    method: 'post',
    data: data
  })
}

export function updateManagementPlan(data) {
  return request({
    url: '/system/managementPlan/updateManagementPlan',
    method: 'post',
    data: data
  })
}