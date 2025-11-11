<template>
  <div class="app-container">
    <div style="display: flex;justify-content: space-between">
      <el-form :inline="true" style="display: flex;align-items: center;flex-wrap: wrap;" >
        <el-form-item>
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="openDialog('add',{})"
              v-hasPermi="['6sInspectChecklist:add']"
          >新增</el-button>
        </el-form-item>
        <el-form-item v-if="isAdmin" label="单位：" >
          <el-select v-model="data.queryParams.companyId" placeholder="请选择" clearable>
            <el-option
                v-for="item in companyList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item >
          <el-button v-if="isAdmin" type="primary" @click="getList">查询</el-button>
          <el-button v-if="isAdmin" type="primary" plain @click="reset">重置</el-button>
<!--          <el-button type="primary">导出</el-button>-->
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <el-table v-loading="loading" :data="dataList" :border="true">
      <el-table-column type="index" label="序号"></el-table-column>
      <el-table-column prop="inspectionName" align="center" label="检查表名称"></el-table-column>
      <el-table-column prop="year" align="center" label="年份"></el-table-column>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button link type="primary" @click="openDialog('view',scope.row)">查看</el-button>
          <el-button link type="primary" @click="openDialog('edit',scope.row)" v-hasPermi="['6sInspectChecklist:edit']">编辑</el-button>
          <el-button link type="primary" @click="downloadFile(scope.row)">导出</el-button>
          <el-button link type="danger" @click="handleDelete(scope.row)" v-hasPermi="['6sInspectChecklist:del']">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination
        v-show="total > 0"
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
    />

    <edit-dialog ref="dialogRef" @getList=getList></edit-dialog>
  </div>
</template>

<script setup>
import {getCurrentInstance, onMounted, onUnmounted, reactive, ref, toRefs} from "vue";
import {ElMessage, ElMessageBox} from "element-plus";
import {delCompany, getCompany} from "@/api/onlineEducation/company";
import Cookies from "js-cookie";
import editDialog from './components/editDialog.vue'
import useUserStore from "@/store/modules/user";
import {getStandardTemp,delStandardTemp} from "@/api/standardSys/standardSys";
import { renderAsync } from "docx-preview";
import {
  delInternalAuditCheck,
  delMeetingsList,
  getInternalAuditCheck, getInternalAuditCheckInfo,
  getMeetingsList
} from "@/api/innerReview/meetingReview";
import {generateWordDocument} from "@/utils/exportWord";
import {
  delMaintenanceService,
  getMaintenanceRecordDetail, getMaintenanceServiceDetail,
  getMaintenanceServiceList
} from "@/api/infrastructureMng/ledger";
import {delSixInspection, getSixInspectionDetail, getSixInspectionList} from "@/api/assetManage/assetMng";


const userStore = useUserStore()
const { proxy } = getCurrentInstance();
const loading = ref(false);
const dialogRef = ref();
const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    companyId: null
  },
  total: 0,
  dataList: [],
  companyList: [],
  isAdmin: false,
  maintainList: [
    {
      id: null,
      sort: 1,
      project: '工作区域地面是否清扫干净，无散落杂物',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 2,
      project: '工作空间通风和光照条件是否良好',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 3,
      project: '工作台或桌面是否擦拭干净或有残留物品',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 4,
      project: '工作台或桌面工具、文具、文件等是否干净、整齐有序',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 5,
      project: '区域消防器具是否齐全、状态良好、有无定期检查',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 6,
      project: '通道是否设置合理或顺畅',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 7,
      project: '危化品放置和标识是否合规',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 8,
      project: '仓库是否按货物分类进行区域管理',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 9,
      project: '整顿时是否考虑方便FIFO原则',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 10,
      project: '保留品、不良品、废料是否定期处理',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 11,
      project: '不必要或剩余物料、工具、治具等是否全部清离现场',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 12,
      project: '作业指导书、安全操作规程等是否设置合理',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 13,
      project: '电气设备运行情况和环境条件是否良好',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 14,
      project: '员工是否按设备操作规范作业',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    },{
      id: null,
      sort: 15,
      project: '生产人员作业时是否佩戴防护用品',
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    }
  ]
});

const { queryParams, total, dataList,companyList, isAdmin, maintainList } = toRefs(data);
const userInfo = ref()
onMounted(async ()=>{
  if(userStore.roles.includes('admin')){
    data.isAdmin = true
    await getCompanyList()
  }else{
    data.isAdmin = false
    data.queryParams.companyId = userStore.companyId
  }
  await getList()
})

onUnmounted(()=>{

})

const getList = async () => {
  loading.value = true
  const res = await getSixInspectionList(data.queryParams)
  if(res.code == 200){
    data.dataList = res.data.list || []
    data.total = res.data.total
  }else{
    ElMessage.warning(res.message)
  }
  loading.value = false
}

const getCompanyList = async ()=>{
  const queryParams = {
    pageNum: 1,
    pageSize: 999
  }
  const res = await getCompany(queryParams)
  if (res.code == 200) {
    data.companyList = res.data.list?res.data.list:[]
    // data.queryParams.companyId = data.companyList[0].id
  } else {
    ElMessage.warning(res.message)
  }
}

const downloadFile = async (val)=>{
  const res = await getSixInspectionDetail({id: val.id})
  if(res.code == 200){
    if(res.data){
      let tableData = res.data
      tableData.table = data.maintainList.map(item =>{
        return {
          sort: item.sort,
          project: item.project,
          result1: tableData.sixInspectionContentList.find(i=>i.sort == item.sort)?.contentResult == 1 ? '√': '',
          result2: tableData.sixInspectionContentList.find(i=>i.sort == item.sort)?.contentResult == 2 ? '√': '',
          result3: tableData.sixInspectionContentList.find(i=>i.sort == item.sort)?.contentResult == 3 ? '√': '',
          concreteProblems: tableData.sixInspectionContentList.find(i=>i.sort == item.sort)?.concreteProblems,
          responsibleDepartment: tableData.sixInspectionContentList.find(i=>i.sort == item.sort)?.responsibleDepartment,
        }
      })
      if(Array.isArray(tableData.sixInspectionProblemList) && tableData.sixInspectionProblemList.length>0){
        tableData.problem = tableData.sixInspectionProblemList?.map((item,index)=>{
          return {
            ...item,
            index: index + 1
          }
        })
      }
      tableData.inspectionDate = tableData.inspectionDate.substring(0,10)
      if(data.isAdmin){
        tableData.companyName = data.companyList.find(i=>i.id == val.companyId)?.name
      }else{
        tableData.companyName = userStore.companyName
      }
      try {
        generateWordDocument('/6sReviewSheet.docx', tableData, tableData.companyName + tableData.inspectionName + '.docx');
      } catch (error){
        ElMessage({
          type: 'warning',
          message: '导出失败'
        });
      }
    }else{
      ElMessage.warning('暂无数据')
    }
  }else{
    ElMessage.warning(res.message)
  }
}

const openDialog = (type, value) => {
  dialogRef.value.openDialog(type, value, data.queryParams.companyId, data.isAdmin, data.companyList);
}

/** 重置新增的表单以及其他数据  */
const reset= async()=> {
  data.queryParams = {
    pageNum: 1,
    pageSize: 10,
    companyId: null
  }
  await getCompanyList()
  await getList()
}
const handleDelete = (val) => {
  ElMessageBox.confirm(
      '确定删除此条数据？',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
      .then( async() => {
        const res = await delSixInspection({id: val.id})
        if(res.code == 200){
          ElMessage.success('数据删除成功')
          await getList()
        }else{
          ElMessage.warning(res.message)
        }
      })
}

</script>
