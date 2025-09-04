<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="75%"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="superRef" :rules="state.formRules" label-width="150px">
        <el-form-item v-if="state.isAdmin" label="企业:" prop="companyId">
          <el-select v-model="state.form.companyId" placeholder="请选择" :disabled="state.title =='查看'" clearable @change="getDeptList">
            <el-option
                v-for="item in state.companyList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="检查表名称:" prop="inspectionName">
              <el-input v-model.trim="state.form.inspectionName" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="年份:" prop="year">
              <el-date-picker
                  v-model="state.form.year"
                  type="year"
                  value-format="YYYY"
                  placeholder="请选择年份"
                  :disabled="state.title =='查看'"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="受检查区域:" prop="inspectionContent">
              <el-input v-model.trim="state.form.inspectionContent" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="检查日期:" prop="inspectionDate">
              <el-date-picker
                  v-model="state.form.inspectionDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-table :data="state.maintainList" :border="true" class="customedTable" style="margin-bottom: 30px">
          <el-table-column label="序号" type="index" align="center"/>
          <el-table-column label="检查项目" prop="project" align="center"/>
          <el-table-column label="是否符合" prop="contentResult" align="center">
            <template #default="scope">
              <el-radio-group v-model="scope.row.contentResult" :disabled="state.title =='查看'">
                <el-radio :label="1">符合</el-radio>
                <el-radio :label="2">不符合</el-radio>
                <el-radio :label="3">不涉及</el-radio>
              </el-radio-group>
            </template>
          </el-table-column>
          <el-table-column label="具体问题" prop="concreteProblems" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.concreteProblems"
                  size="large"
                  type="textarea"
                  style="width: 100%"
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="责任部门" prop="responsibleDepartment" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.responsibleDepartment"
                  size="large"
                  type="textarea"
                  style="width: 100%"
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
        </el-table>
        <el-form-item label="其他问题:" prop="sixInspectionProblemList">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="addLine"
              style="margin-bottom: 10px"
              v-if="state.title !== '查看'"
          >新增</el-button>
        </el-form-item>
        <el-table :data="state.form.sixInspectionProblemList" class="customedTable" :border="true">
          <el-table-column label="序号" type="index" width="80" align="center">
          </el-table-column>
          <el-table-column label="问题" prop="problems" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.problems"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="备注" prop="remark" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.remark"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="70" v-if="state.title !== '查看'">
            <template #default="scope">
              <el-button link type="danger" @click="handleDelete(scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-row>
          <el-col :span="12">
            <el-form-item label="编制:" prop="establishmentId">
              <el-select clearable v-model="state.form.establishmentId" :disabled="state.title =='查看'" filterable placeholder="编制" style="width: 100%">
                <el-option
                    v-for="item in state.userList"
                    :key="item.userId"
                    :label="item.name"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="审批:" prop="approvalId">
              <el-select clearable v-model="state.form.approvalId" :disabled="state.title =='查看'" filterable placeholder="审批" style="width: 100%">
                <el-option
                    v-for="item in state.userList"
                    :key="item.userId"
                    :label="item.name"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer v-if="state.title !='查看'">
        <span class="dialog-footer">
            <el-button @click="handleClose" size="default">取 消</el-button>
            <el-button type="primary"  @click="onSubmit" size="default" v-preReClick>确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {reactive, ref, toRefs, defineEmits, nextTick, onMounted} from 'vue'
import {ElMessage} from "element-plus";
import {Base64} from "js-base64"
import {getToken} from "@/utils/auth";
import {
  addInternalAuditCheck, getInternalAuditCheckInfo,
  updateInternalAuditCheck
} from "@/api/innerReview/meetingReview";
import {getDepart} from "@/api/orgStructure/depart";
import {listUser} from "@/api/system/user";
import {getMaintenanceServiceDetail, updateMaintenanceService} from "@/api/infrastructureMng/ledger";
import {getSixInspectionDetail, saveSixInspection} from "@/api/assetManage/assetMng";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()
const checkFiles = (rule, value, callback) => {
  if (state.fileList.length == 0) {
    callback(new Error('请上传文件'))
  } else {
    callback()
  }
}
const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    inspectionName: '',
    year: '',
    inspectionContent: '',
    inspectionDate: '',
    sixInspectionContentList: [],
    sixInspectionProblemList: [],
    delProblemIds: [],
    establishmentId: null,
    establishmentName: '',
    approvalId: null,
    approvalName: ''
  },
  oldServiceUsers: [],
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
  ],
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    inspectionName: [{ required: true, message: '请填写检查表名称', trigger: 'blur' }],
    year: [{ required: true, message: '请选择年份', trigger: 'blur' }],
    inspectionContent: [{ required: true, message: '请填写受检查区域', trigger: 'blur' }],
    inspectionDate: [{ required: true, message: '请选择检查日期', trigger: 'blur' }],
    establishmentId: [{ required: true, message: '请选择编制人', trigger: 'blur' }],
    approvalId: [{ required: true, message: '请选择审批人', trigger: 'blur' }],
  },
  isAdmin: false,
  companyList: [],
  userList: []
})
onMounted(() => {

});

const openDialog = async (type, value,companyId, isAdmin, companyList) => {
  state.isAdmin = isAdmin
  if(isAdmin){
    state.companyList = companyList
  }
  await getUserList(companyId)
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  state.form.companyId = companyId
  if(state.title == '编辑'||state.title == '查看'){
    await getInfo(value.id)
  }
  dialogVisible.value = true
}

const onSubmit = async () => {
  const valid = await superRef.value.validate();
  if(valid){
    if(state.maintainList.find(item=>item.contentResult == null || item.concreteProblems == '' || item.responsibleDepartment == '')){
      ElMessage.warning('请完善检查表格内容')
      return
    }
    const data = JSON.parse(JSON.stringify(state.form))
    data.delProblemIds = state.oldServiceUsers.filter(i =>!data.sixInspectionProblemList.some(item=>item.id == i.id)).map(i=>i.id)
    data.sixInspectionContentList = state.maintainList.map(item=>{
      return {
        id: item.id,
        sort: item.sort,
        contentResult: item.contentResult,
        concreteProblems: item.concreteProblems,
        responsibleDepartment: item.responsibleDepartment
      }
    })
    data.establishmentName = state.userList.find(i=>i.userId == data.establishmentId)?.name
    data.approvalName = state.userList.find(i=>i.userId == data.approvalId)?.name
    if(state.title == '新增'){
      delete data.id
      const res = await saveSixInspection(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }else{
      const res = await saveSixInspection(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }
  }
}

const addLine = () => {
  const obj = {
    id: null,
    sixInspectionId: null,
    problems: '',
    remark: ''
  }
  state.form.sixInspectionProblemList.push(obj);
}

const handleDelete = (i) =>{
  state.form.sixInspectionProblemList = state.form.sixInspectionProblemList.filter((item,index) => index != i)
}

const getInfo = async (id)=> {
  const res = await getSixInspectionDetail({id: id})
  if(res.code == 200){
    Object.keys(state.form).forEach(key => {
      if (key in res.data) {
        state.form[key] = res.data[key]
      }
    })
    state.oldServiceUsers = state.form.sixInspectionProblemList?.map(item=>{
      return {
        id: item.id,
        sixInspectionId: item.sixInspectionId,
        problems: item.problems,
        remark: item.remark
      }
    })
    state.maintainList = state.maintainList.map(item=>{
      return {
        id: state.form.sixInspectionContentList.find(i=>i.sort == item.sort)?.id,
        sort: item.sort,
        project: item.project,
        contentResult: state.form.sixInspectionContentList.find(i=>i.sort == item.sort)?.contentResult,
        concreteProblems: state.form.sixInspectionContentList.find(i=>i.sort == item.sort)?.concreteProblems,
        responsibleDepartment: state.form.sixInspectionContentList.find(i=>i.sort == item.sort)?.responsibleDepartment,
      }
    })
  }else{
    ElMessage.warning(res.message)
  }
}

const getDeptList = async ()=>{
  state.form.establishmentId = null
  state.form.establishmentName = ''
  state.form.approvalId = null
  state.form.approvalName = ''
  await getUserList(state.form.companyId)
}


const getUserList = async (companyId)=> {
  const res = await listUser({pageIndex: 1,pageSize: 999,companyId: companyId})
  if(res.code == 200){
    state.userList = res.data.list?res.data.list.map(item=>{
      const user = item.id
      const {id, ...data} = item
      return {
        ...data,
        userId: user
      }
    }):[]
  }else{
    ElMessage.warning(res.message)
  }
}

const handleClose = () => {
  state.form = {
    id: null,
    companyId: null,
    inspectionName: '',
    year: '',
    inspectionContent: '',
    inspectionDate: '',
    sixInspectionContentList: [],
    sixInspectionProblemList: [],
    delProblemIds: [],
    establishmentId: null,
    establishmentName: '',
    approvalId: null,
    approvalName: ''
  }
  state.maintainList = state.maintainList.map(i=>{
    return {
      sort: i.sort,
      project: i.project,
      contentResult: null,
      concreteProblems: '',
      responsibleDepartment: ''
    }
  })
  superRef.value.clearValidate();
  superRef.value.resetFields()
  dialogVisible.value = false;
}

defineExpose({
  openDialog
});

</script>

<style scoped lang="scss">
.notice{
  :deep(.el-form .el-form-item__label) {
    font-size: 15px;
  }
  .file {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
<style lang="scss">
.customedTable{
  width: calc(100% - 150px);
  margin-left: 150px;
  margin-bottom: 30px;
  .el-table__cell{
    padding: 2px 0 !important;
    font-size: 14px !important;
  }
  .cell{
    padding: 0 2px !important;
    font-size: 14px !important;
  }
}
</style>
