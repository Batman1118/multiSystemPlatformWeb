import request from '@/utils/request'


export function uploadFileRequest(data,uploadProgressHandle) {
    return request({
        url: '/system/common/uploadSlice',
        method: 'post',
        headers:{'Content-Type':'multipart/form-data'},
        data: data,
        onUploadProgress: uploadProgressHandle
    })
}

export function mergeFileRequest(data) {
    return request({
        url: '/system/common/uploadMerge',
        headers:{'Content-Type':'multipart/form-data'},
        method: 'post',
        data: data
    })
}
