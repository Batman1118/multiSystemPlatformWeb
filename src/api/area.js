import request from '@/utils/request'

// 获取地区列表
export function getRegionTree(params) {
    return request({
        url: '/system/region/regionTree',
        headers: {
            isToken: false
        },
        method: 'get',
        params: params
    })
}