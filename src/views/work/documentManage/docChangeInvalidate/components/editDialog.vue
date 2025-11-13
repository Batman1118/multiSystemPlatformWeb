<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="50%"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="superRef" :rules="state.formRules" label-width="150px" >
        <el-form-item v-if="state.isAdmin" label="单位:" prop="companyId">
          <el-select v-model="state.form.companyId" placeholder="请选择" clearable @change="getDeptList" :disabled="state.title =='查看'">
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
            <el-form-item label="文件名称:" prop="fileName">
              <el-input v-model.trim="state.form.fileName" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="编号:" prop="number">
              <el-input v-model.trim="state.form.number" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="提出部门:" prop="deptId">
              <el-select
                  clearable
                  v-model="state.form.deptId"
                  :disabled="state.title =='查看'"
                  filterable
                  placeholder="选择部门"
                  style="width: 100%"
              >
                <el-option
                    v-for="item in state.deptList"
                    :key="item.deptId"
                    :label="item.deptName"
                    :value="item.deptId"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="更改人:" prop="modifierId">
              <el-select clearable v-model="state.form.modifierId" :disabled="state.title =='查看'" filterable placeholder="更改人" style="width: 100%">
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
        <el-row>
          <el-col :span="8">
            <el-form-item label="页次:" prop="pageNumber">
              <el-input v-model.trim="state.form.pageNumber" :readonly="state.title =='查看'" style="width: 100%"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="原版/次:" prop="originalNumber">
              <el-input v-model.trim="state.form.originalNumber" :readonly="state.title =='查看'" style="width: 100%"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="现版/次:" prop="currentNumber">
              <el-input v-model.trim="state.form.currentNumber" :readonly="state.title =='查看'" style="width: 100%"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="更改原因:" prop="modifierReason">
              <el-input v-model.trim="state.form.modifierReason" type="textarea" :readonly="state.title =='查看'" :autosize="{ minRows: 2 }"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="更改方式:" prop="modifierType">
              <el-select v-model="state.form.modifierType" :disabled="state.title =='查看'" placeholder="请选择" clearable>
                <el-option key="1" label="划改" :value="1"></el-option>
                <el-option key="2" label="换页" :value="2"></el-option>
                <el-option key="3" label="换版" :value="3"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="更改日期:" prop="modifierTime">
              <el-date-picker
                  :disabled="state.title === '查看'"
                  v-model="state.form.modifierTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="实施日期:" prop="implementTime">
              <el-date-picker
                  :disabled="state.title === '查看'"
                  v-model="state.form.implementTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="更改前:" prop="modifierFront">
              <el-input v-model.trim="state.form.modifierFront" type="textarea" :readonly="state.title =='查看'" :autosize="{ minRows: 2 }"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="更改后:" prop="modifierBack">
              <el-input v-model.trim="state.form.modifierBack" type="textarea" :readonly="state.title =='查看'" :autosize="{ minRows: 2 }"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="评价对其他相关文件的影响:" prop="documentChangesInvalidatedEvaluateList">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="addLine(1)"
              style="margin-bottom: 10px"
              v-if="state.title !='查看'"
          >新增</el-button>
        </el-form-item>
        <el-table :data="state.form.documentChangesInvalidatedEvaluateList" class="customedTable" :border="true">
          <el-table-column label="序号" type="index" width="80" align="center">
          </el-table-column>
          <el-table-column label="文件名称" prop="fileName" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.fileName"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="编号" prop="fileNumber" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.fileNumber"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="70" v-if="state.title !='查看'">
            <template #default="scope">
              <el-button link type="danger" @click="handleDelete(1,scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-row>
          <el-col :span="12">
            <el-form-item label="申请人:" prop="applyId">
              <el-select clearable v-model="state.form.applyId" :disabled="state.title =='查看'" filterable style="width: 100%">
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
            <el-form-item label="日期:" prop="applyDate">
              <el-date-picker
                  :disabled="state.title === '查看'"
                  v-model="state.form.applyDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="审核:" prop="processId">
              <el-select clearable v-model="state.form.processId" :disabled="state.title =='查看'" filterable style="width: 100%">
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
            <el-form-item label="日期:" prop="processDate">
              <el-date-picker
                  :disabled="state.title === '查看'"
                  v-model="state.form.processDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="批准:" prop="approvalId">
              <el-select clearable v-model="state.form.approvalId" :disabled="state.title =='查看'" filterable style="width: 100%">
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
            <el-form-item label="日期:" prop="approvalDate">
              <el-date-picker
                  :disabled="state.title === '查看'"
                  v-model="state.form.approvalDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="发放信息:" prop="documentChangesInvalidatedIssueList">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="addLine(2)"
              style="margin-bottom: 10px"
              v-if="state.title !='查看'"
          >新增</el-button>
        </el-form-item>
        <el-table :data="state.form.documentChangesInvalidatedIssueList" class="customedTable" :border="true">
          <el-table-column label="序号" type="index" width="80" align="center">
          </el-table-column>
          <el-table-column label="发放部门" prop="distributionDeptName" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.distributionDeptName"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="签收人" prop="distributionSign" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.distributionSign"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="日期" prop="distributionDate" align="center">
            <template #default="scope">
              <el-date-picker
                  v-model="scope.row.distributionDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
              />
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center" width="70" v-if="state.title !='查看'">
            <template #default="scope">
              <el-button link type="danger" @click="handleDelete(2,scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
        <el-form-item label="备注:" prop="remark">
          <el-input v-model.trim="state.form.remark" type="textarea" :autosize="{ minRows: 2 }" :readonly="state.title =='查看'"></el-input>
        </el-form-item>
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
import {addStandingBook, updateStandingBook} from "@/api/infrastructureMng/ledger";
import {
  getDocChangesInvalidateDetail,
  getDocDistributeCollectDetail,
  saveDocChangesInvalidate
} from "@/api/documentManage";
import {getEmployeeRecords} from "@/api/onlineEducation/user";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()

const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    fileName: '',
    number: '',
    deptId: null,
    modifierId: null,
    modifierName: '',
    pageNumber: '',
    originalNumber: '',
    currentNumber: '',
    modifierReason: '',
    modifierType: null,
    modifierTime: '',
    implementTime: '',
    modifierFront: '',
    modifierBack: '',
    documentChangesInvalidatedEvaluateList: [],
    delEvaluateIds: [],
    applyId: null,
    applyName: '',
    applyDate: '',
    processId: null,
    processName: '',
    processDate: '',
    approvalId: null,
    approvalName: '',
    approvalDate: '',
    documentChangesInvalidatedIssueList: [],
    delInvalidatedIssueIds: [],
    remark: ''
  },
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    fileName: [{ required: true, message: '请填写文件名称', trigger: 'blur' }],
    number: [{ required: true, message: '请填写编号', trigger: 'blur' }],
    deptId: [{ required: true, message: '请选择部门',  trigger: 'blur' }],
    modifierId: [{ required: true, message: '请选择更改人',  trigger: 'blur' }],
    pageNumber: [{ required: true, message: '请填写页次',  trigger: 'blur' }],
    originalNumber: [{ required: true, message: '请填写原版/次',  trigger: 'blur' }],
    currentNumber: [{ required: true, message: '请填写现版/次',  trigger: 'blur' }],
    modifierReason: [{ required: true, message: '请填写更改原因',  trigger: 'blur' }],
    modifierType: [{ required: true, message: '请选择更改方式',  trigger: 'blur' }],
    modifierTime: [{ required: true, message: '请选择更改日期',  trigger: 'blur' }],
    implementTime: [{ required: true, message: '请选择实施日期',  trigger: 'blur' }],
    modifierFront: [{ required: true, message: '请填写更改前',  trigger: 'blur' }],
    modifierBack: [{ required: true, message: '请填写更改后',  trigger: 'blur' }],
    applyId: [{ required: true, message: '请选择申请人',  trigger: 'blur' }],
    applyDate: [{ required: true, message: '请选择申请日期',  trigger: 'blur' }],
    processId: [{ required: true, message: '请选择审核人',  trigger: 'blur' }],
    processDate: [{ required: true, message: '请选择审核日期',  trigger: 'blur' }],
    approvalId: [{ required: true, message: '请选择批准人',  trigger: 'blur' }],
    approvalDate: [{ required: true, message: '请选择批准日期',  trigger: 'blur' }]
  },
  isAdmin: false,
  companyList: [],
  deptList: [],
  userList: [],
  oldList1: [],
  oldList2: []
})
onMounted(() => {

});

const openDialog = async (type, value,companyId, isAdmin, companyList) => {
  state.isAdmin = isAdmin
  if(isAdmin){
    state.companyList = companyList
  }
  await getUserList(companyId)
  await getDepartList(companyId)
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  state.form.companyId = companyId
  if(state.title == '编辑'||state.title == '查看'){
    await getInfo(value.id)
  }
  dialogVisible.value = true
}

const addLine = (type) => {
  if(type == 1){
    const obj = {
      id: null,
      documentChangesId: null,
      fileName: '',
      fileNumber: ''
    }
    state.form.documentChangesInvalidatedEvaluateList.push(obj);
  }else{
    const obj = {
      id: null,
      documentChangesId: null,
      distributionDeptName: '',
      distributionSign: '',
      distributionDate: ''
    }
    state.form.documentChangesInvalidatedIssueList.push(obj);
  }
}

const handleDelete = (type,i) =>{
  if(type == 1){
    state.form.documentChangesInvalidatedEvaluateList = state.form.documentChangesInvalidatedEvaluateList.filter((item,index) => index != i)
  }else{
    state.form.documentChangesInvalidatedIssueList = state.form.documentChangesInvalidatedIssueList.filter((item,index) => index != i)
  }
}

const onSubmit = async () => {
  const valid = await superRef.value.validate();
  if(valid){
    const data = JSON.parse(JSON.stringify(state.form))
    data.delEvaluateIds = state.oldList1.filter(i =>!data.documentChangesInvalidatedEvaluateList.some(item=>item.id == i.id)).map(i=>i.id)
    data.delInvalidatedIssueIds = state.oldList2.filter(i =>!data.documentChangesInvalidatedIssueList.some(item=>item.id == i.id)).map(i=>i.id)
    data.modifierName = state.userList.find(i=>i.userId == data.modifierId)?.name
    data.applyName = state.userList.find(i=>i.userId == data.applyId)?.name
    data.processName = state.userList.find(i=>i.userId == data.processId)?.name
    data.approvalName = state.userList.find(i=>i.userId == data.approvalId)?.name
    if(state.title == '新增'){
      delete data.id
      const res = await saveDocChangesInvalidate(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false
      }else{
        ElMessage.warning(res.message)
      }
    }else{
      const res = await saveDocChangesInvalidate(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false
      }else{
        ElMessage.warning(res.message)
      }
    }
  }
}

const getDeptList = async ()=>{
  state.form.modifierId = null
  state.form.applyId= null
  state.form.processId= null
  state.form.approvalId = null
  await getDepartList(state.form.companyId)
  await getUserList(state.form.companyId)
}

const getDepartList = async (companyId)=> {
  const params = {
    companyId: companyId
  }
  const res = await getDepart(params)
  if(res.code == 200){
    state.deptList = res.data
  }else{
    ElMessage.warning(res.message)
  }
}

const getUserList = async (companyId)=> {
  const res = await getEmployeeRecords({companyId: companyId})
  if(res.code == 200){
    state.userList = res.data.list?res.data.list:[]
  }else{
    ElMessage.warning(res.message)
  }
}


const getInfo = async (id)=> {
  const res = await getDocChangesInvalidateDetail({id: id})
  if(res.code == 200){
    Object.keys(state.form).forEach(key => {
      if (key in res.data) {
        state.form[key] = res.data[key]
      }
    })
    state.form.documentChangesInvalidatedEvaluateList = res.data.documentChangesInvalidatedEvaluateList?.map(
        ({ id, documentChangesId, fileName, fileNumber}) => ({
          id, documentChangesId, fileName, fileNumber
        })
    )
    state.form.documentChangesInvalidatedIssueList = res.data.documentChangesInvalidatedIssueList?.map(
        ({ id, documentChangesId, distributionDeptName, distributionSign, distributionDate}) => ({
          id, documentChangesId, distributionDeptName, distributionSign, distributionDate
        })
    )
    state.oldList1 = state.form.documentChangesInvalidatedEvaluateList
    state.oldList2 = state.form.documentChangesInvalidatedIssueList
  }else{
    ElMessage.warning(res.message)
  }
}

const handleClose = () => {
  state.form = {
    id: null,
    companyId: null,
    fileName: [],
    number: '',
    deptId: null,
    modifierId: null,
    modifierName: '',
    pageNumber: '',
    originalNumber: '',
    currentNumber: '',
    modifierReason: '',
    modifierType: null,
    modifierTime: '',
    implementTime: '',
    modifierFront: '',
    modifierBack: '',
    documentChangesInvalidatedEvaluateList: [],
    delEvaluateIds: [],
    applyId: null,
    applyName: '',
    applyDate: '',
    processId: null,
    processName: '',
    processDate: '',
    approvalId: null,
    approvalName: '',
    approvalDate: '',
    documentChangesInvalidatedIssueList: [],
    delInvalidatedIssueIds: [],
    remark: ''
  }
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
