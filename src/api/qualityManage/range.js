import request from '@/utils/request'


export function getCatalogueData(params) {
    return request({
        url: '/quality-target/catalogueData/list',
        method: 'get',
        params: params
    })
}



export function addCatalogueData(data) {
    return request({
        url: '/quality-target/catalogueData/insert',
        method: 'post',
        data: data
    })
}

export function editCatalogueData(params) {
    return request({
        url: `/quality-target/catalogueData/update`,
        method: 'post',
        data: params
    })
}

export function delCatalogueData(data) {
    return request({
        url: `/quality-target/catalogueData/deleted?catalogueDataId=${data}`,
        method: 'get'
    })
}



//文件
export function getFile(params) {
    return request({
        url: '/quality-target/catalogueDataFile/list',
        method: 'get',
        params: params
    })
}

export function addFile(data) {
    return request({
        url: '/quality-target/catalogueDataFile/insert',
        method: 'post',
        data: data
    })
}

export function editFile(params) {
    return request({
        url: `/quality-target/catalogueDataFile/update`,
        method: 'post',
        data: params
    })
}

export function delFile(data) {
    return request({
        url: `/quality-target/catalogueDataFile/deleted?dataFileId=${data}`,
        method: 'get'
    })
}
