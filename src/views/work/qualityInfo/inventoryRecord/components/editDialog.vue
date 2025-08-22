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
      <el-form :model="state.form" size="default" ref="superRef" :rules="state.formRules" label-width="150px" >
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
        <el-form-item label="记录名称:" prop="recordName">
          <el-input v-model.trim="state.form.recordName" :readonly="state.title =='查看'" placeholder="文件名称"></el-input>
        </el-form-item>
        <el-form-item label="材料清单:" prop="warehousingRecordDetails">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="addLine"
              style="margin-bottom: 10px"
              v-if="state.title !=='查看'"
          >新增</el-button>
        </el-form-item>
        <el-table :data="state.form.warehousingRecordDetails" class="customedTable" :border="true">
          <el-table-column label="序号" type="index" width="80" align="center">
          </el-table-column>
          <el-table-column label="登记时间" prop="boardingTime" align="center">
            <template #default="scope">
              <el-date-picker
                  v-model="scope.row.boardingTime"
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm"
                  placeholder="请选择时间"
                  :disabled="state.title =='查看'"
              />
            </template>
          </el-table-column>
          <el-table-column label="名称" prop="name" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.name"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="入库-单位" prop="enterCompany" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.enterCompany"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="入库数量" prop="enterNum" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim.number="scope.row.enterNum"
                  size="large"
                  type="number"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="入库-入库经手人" prop="enterPerson" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.enterPerson"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="出库-出库单位" prop="outboundCompany" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.outboundCompany"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="出库-出库数量" prop="outboundNum" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim.number="scope.row.outboundNum"
                  size="large"
                  type="number"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="出库-出库经手人" prop="outboundPerson" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.outboundPerson"
                  size="large"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="库存数量" prop="amount" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim.number="scope.row.amount"
                  size="large"
                  type="number"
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
          <el-table-column label="操作" align="center" width="70" v-if="state.title !=='查看'">
            <template #default="scope">
              <el-button link type="danger" @click="handleDelete(scope.$index)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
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
import {getToken} from "@/utils/auth";
import {
  updateMaintenanceEvaluate,
  getMaintenanceEvaluateDetail
} from "@/api/infrastructureMng/ledger";

import {listUser} from "@/api/system/user";
import {getWarehousingRecordDetail, updateWarehousingRecord} from "@/api/outsourcingCooperate/outsourcingCooperate";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()
const checkList = (rule, value, callback) => {
  if (state.form.warehousingRecordDetails.length == 0) {
    callback(new Error('材料清单不可为空'))
  } else {
    callback()
  }
}
const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    recordName: '',
    warehousingRecordDetails: [],
    delDetails: []
  },
  oldDeviceList: [],
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    recordName: [{ required: true, message: '请填写记录名称',  trigger: 'blur' }],
    warehousingRecordDetails: [{ required: true, validator: checkList, trigger: 'blur' }],
  },
  isAdmin: false,
  companyList: []
})
onMounted(() => {

});

const openDialog = async (type, value,companyId, isAdmin, companyList) => {
  state.isAdmin = isAdmin
  if(isAdmin){
    state.companyList = companyList
  }
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  state.form.companyId = companyId
  if(state.title == '编辑'||state.title == '查看'){
    await getInfo(value.id)
  }
  dialogVisible.value = true
}

const addLine = () => {
  const obj = {
    id: null,
    recordId: null,
    boardingTime: '',
    name: '',
    enterCompany: '',
    enterNum: null,
    enterPerson: '',
    outboundCompany: '',
    outboundNum: null,
    outboundPerson: '',
    amount: null,
    remark: ''
  }
  state.form.warehousingRecordDetails.push(obj);
}

const handleDelete = (i) =>{
  state.form.warehousingRecordDetails = state.form.warehousingRecordDetails.filter((item,index) => index != i)
}

const onSubmit = async () => {
  const valid = await superRef.value.validate();
  if(valid){
    const data = JSON.parse(JSON.stringify(state.form))
    console.log(data,'return')
    // return
    data.delDetails = state.oldDeviceList.filter(i =>!data.warehousingRecordDetails.some(item=>item.id == i.id)).map(i=>i.id)
    if(state.title == '新增'){
      delete data.id
      const res = await updateWarehousingRecord(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }else{
      const res = await updateWarehousingRecord(data)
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

const getInfo = async (id)=> {
  const res = await getWarehousingRecordDetail({id: id})
  if(res.code == 200){
    Object.keys(state.form).forEach(key => {
      if (key in res.data) {
        state.form[key] = res.data[key]
      }
    })
    state.form.warehousingRecordDetails = res.data.warehousingRecordDetails?.map(item=>{
      return {
        id: item.id,
        recordId: item.recordId,
        boardingTime: item.boardingTime,
        name: item.name,
        enterCompany: item.enterCompany,
        enterNum: item.enterNum,
        enterPerson: item.enterPerson,
        outboundCompany: item.outboundCompany,
        outboundNum: item.outboundNum,
        outboundPerson: item.outboundPerson,
        amount: item.amount,
        remark: item.remark
      }
    })
    state.oldDeviceList = state.form.warehousingRecordDetails
  }else{
    ElMessage.warning(res.message)
  }
}

const getDeptList = async ()=>{
  // state.form.establishmentId = null
  // state.form.processId = null
  // state.form.approvalId = null
  // await getUserList(state.form.companyId)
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
    recordName: '',
    warehousingRecordDetails: [],
    delDetails: []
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
