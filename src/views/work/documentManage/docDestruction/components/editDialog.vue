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
            <el-form-item label="文件名称:" prop="fileName">
              <el-input v-model.trim="state.form.fileName" :disabled="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="序号:" prop="sort">
              <el-input v-model.number.trim="state.form.sort" :disabled="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="编号:" prop="number">
              <el-input v-model.trim="state.form.number" :disabled="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="版本:" prop="edition">
              <el-input v-model.trim="state.form.edition" :disabled="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="份数:" prop="copies">
              <el-input v-model.number.trim="state.form.copies" type="number" :disabled="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="销毁原因:" prop="destruction">
              <el-input v-model.trim="state.form.destruction" type="textarea" :autosize="{ minRows: 4}" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="申请人:" prop="destructionApplyId">
              <el-select clearable v-model="state.form.destructionApplyId" :disabled="state.title =='查看'" filterable placeholder="申请人" style="width: 100%">
                <el-option
                    v-for="item in state.userList"
                    :key="item.userId"
                    :label="item.name"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="日期:" prop="destructionApplyDate">
              <el-date-picker
                  v-model="state.form.destructionApplyDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="所在部意见:" prop="deptOpinions">
              <el-input v-model.trim="state.form.deptOpinions" type="textarea" :autosize="{ minRows: 4}" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="人员:" prop="deptUserId">
              <el-select clearable v-model="state.form.deptUserId" :disabled="state.title =='查看'" filterable placeholder="人员" style="width: 100%">
                <el-option
                    v-for="item in state.userList"
                    :key="item.userId"
                    :label="item.name"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="日期:" prop="deptDate">
              <el-date-picker
                  v-model="state.form.deptDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="文件保管部门意见:" prop="safekeepingOpinions">
              <el-input v-model.trim="state.form.safekeepingOpinions" type="textarea" :autosize="{ minRows: 4}" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="人员:" prop="safekeepingId">
              <el-select clearable v-model="state.form.safekeepingId" :disabled="state.title =='查看'" filterable placeholder="人员" style="width: 100%">
                <el-option
                    v-for="item in state.userList"
                    :key="item.userId"
                    :label="item.name"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="日期:" prop="safekeepingDate">
              <el-date-picker
                  v-model="state.form.safekeepingDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="管理者代表意见:" prop="managementOpinions">
              <el-input v-model.trim="state.form.managementOpinions" type="textarea" :autosize="{ minRows: 4}" :readonly="state.title =='查看'"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="人员:" prop="managementId">
              <el-select clearable v-model="state.form.managementId" :disabled="state.title =='查看'" filterable placeholder="人员" style="width: 100%">
                <el-option
                    v-for="item in state.userList"
                    :key="item.userId"
                    :label="item.name"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="日期:" prop="managementDate">
              <el-date-picker
                  v-model="state.form.managementDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  :disabled="state.title =='查看'"
                  style="width: 100%"
              />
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
import {getMaintenanceRecordDetail, updateMaintenanceRecord} from "@/api/infrastructureMng/ledger";
import {saveDocDestructionApply} from "@/api/documentManage";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()

const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    fileName: '',
    sort: null,
    number: '',
    edition: '',
    copies: null,
    destruction: '',
    destructionApplyId: null,
    destructionApplyName: '',
    destructionApplyDate: '',
    deptOpinions: '',
    deptUserId: null,
    deptUserName: '',
    deptDate: '',
    safekeepingOpinions: '',
    safekeepingId: null,
    safekeepingName: '',
    safekeepingDate: '',
    managementOpinions: '',
    managementId: null,
    managementName: '',
    managementDate: ''
  },
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    fileName: [{ required: true, message: '请填写文件名称', trigger: 'blur' }],
    destruction: [{ required: true, message: '请填写销毁原因',  trigger: 'blur' }],
    destructionApplyId: [{ required: true, message: '请选择申请人',  trigger: 'blur' }],
    destructionApplyDate: [{ required: true, message: '请选择日期',  trigger: 'blur' }],
    deptOpinions: [{ required: true, message: '请填写所在部门意见',  trigger: 'blur' }],
    deptUserId: [{ required: true, message: '请选择人员',  trigger: 'blur' }],
    deptDate: [{ required: true, message: '请选择日期',  trigger: 'blur' }],
    safekeepingOpinions: [{ required: true, message: '请填写文件保管部门意见',  trigger: 'blur' }],
    safekeepingId: [{ required: true, message: '请选择人员',  trigger: 'blur' }],
    safekeepingDate: [{ required: true, message: '请选择日期',  trigger: 'blur' }],
    managementOpinions: [{ required: true, message: '请填写管理者代表意见',  trigger: 'blur' }],
    managementId: [{ required: true, message: '请选择人员',  trigger: 'blur' }],
    managementDate: [{ required: true, message: '请选择日期',  trigger: 'blur' }]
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
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })
  }
  dialogVisible.value = true
}


const onSubmit = async () => {
  const valid = await superRef.value.validate()
  if(valid){
    const data = JSON.parse(JSON.stringify(state.form))
    data.destructionApplyName = state.userList.find(i=>i.userId == data.destructionApplyId)?.name
    data.deptUserName = state.userList.find(i=>i.userId == data.deptUserId)?.name
    data.safekeepingName = state.userList.find(i=>i.userId == data.safekeepingId)?.name
    data.managementName = state.userList.find(i=>i.userId == data.managementId)?.name
    if(state.title == '新增'){
      delete data.id
      const res = await saveDocDestructionApply(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }else{
      const res = await saveDocDestructionApply(data)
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

const getDeptList = async ()=>{
  state.form.destructionApplyId = null
  state.form.deptUserId = null
  state.form.safekeepingId = null
  state.form.managementId = null
  await getUserList(state.form.companyId)
}

const getUserList = async (companyId)=> {
  const res = await listUser({pageIndex: 1,pageSize: 999, companyId: companyId})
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
    fileName: '',
    sort: null,
    number: '',
    edition: '',
    copies: null,
    destruction: '',
    destructionApplyId: null,
    destructionApplyName: '',
    destructionApplyDate: '',
    deptOpinions: '',
    deptUserId: null,
    deptUserName: '',
    deptDate: '',
    safekeepingOpinions: '',
    safekeepingId: null,
    safekeepingName: '',
    safekeepingDate: '',
    managementOpinions: '',
    managementId: null,
    managementName: '',
    managementDate: ''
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
