import request from '@/utils/request'

export function getOutsourcedProductNameList(query) {
  return request({
    url: '/system/outsourcedProduct/selectOutsourcedProductList',
    method: 'get',
    params: query
  })
}

export function delOutsourcedProductNameList(query) {
  return request({
    url: '/system/outsourcedProduct/deletedOutsourcedProduct',
    method: 'get',
    params: query
  })
}

export function updateOutsourcedProductNameList(data) {
  return request({
    url: '/system/outsourcedProduct/saveOutsourcedProduct',
    method: 'post',
    data: data
  })
}

export function getOutsourcedCommonList(query) {
  return request({
    url: '/system/outsourcedCommon/selectOutsourcedCommonList',
    method: 'get',
    params: query
  })
}

export function delOutsourcedCommon(query) {
  return request({
    url: '/system/outsourcedCommon/deletedOutsourcedCommon',
    method: 'get',
    params: query
  })
}

export function updateOutsourcedCommon(data) {
  return request({
    url: '/system/outsourcedCommon/saveOutsourcedCommon',
    method: 'post',
    data: data
  })
}

export function getOutsourcedUnqualifiedList(query) {
  return request({
    url: '/system/outsourcedUnqualified/selectOutsourcedUnqualifiedList',
    method: 'get',
    params: query
  })
}

export function delOutsourcedUnqualified(query) {
  return request({
    url: '/system/outsourcedUnqualified/deletedOutsourcedUnqualified',
    method: 'get',
    params: query
  })
}

export function updateOutsourcedUnqualified(data) {
  return request({
    url: '/system/outsourcedUnqualified/saveOutsourcedUnqualified',
    method: 'post',
    data: data
  })
}

export function getOutsourcedReviewList(query) {
  return request({
    url: '/system/outsourcedReview/selectOutsourcedReviewList',
    method: 'get',
    params: query
  })
}

export function delOutsourcedReview(query) {
  return request({
    url: '/system/outsourcedReview/deletedOutsourcedReview',
    method: 'get',
    params: query
  })
}

export function getOutsourcedReviewDetail(query) {
  return request({
    url: '/system/outsourcedReview/getOutsourcedReview',
    method: 'get',
    params: query
  })
}

export function updateOutsourcedReview(data) {
  return request({
    url: '/system/outsourcedReview/saveOutsourcedReview',
    method: 'post',
    data: data
  })
}

export function getWarehousingRecordList(query) {
  return request({
    url: '/system/warehousingRecord/selectWarehousingRecordList',
    method: 'get',
    params: query
  })
}

export function delWarehousingRecord(query) {
  return request({
    url: '/system/warehousingRecord/deletedWarehousingRecord',
    method: 'get',
    params: query
  })
}

export function getWarehousingRecordDetail(query) {
  return request({
    url: '/system/warehousingRecord/getWarehousingRecord',
    method: 'get',
    params: query
  })
}

export function updateWarehousingRecord(data) {
  return request({
    url: '/system/warehousingRecord/saveWarehousingRecord',
    method: 'post',
    data: data
  })
}

export function getMaterialList(query) {
  return request({
    url: '/system/warehousingRecord/selectMaterialList',
    method: 'get',
    params: query
  })
}

export function delMaterial(query) {
  return request({
    url: '/system/warehousingRecord/deletedMaterial',
    method: 'get',
    params: query
  })
}

export function updateMaterial(data) {
  return request({
    url: '/system/warehousingRecord/saveMaterial',
    method: 'post',
    data: data
  })
}

export function getWarehousingRecordDetailList(query) {
  return request({
    url: '/system/warehousingRecord/selectWarehousingRecordDetailList',
    method: 'get',
    params: query
  })
}
