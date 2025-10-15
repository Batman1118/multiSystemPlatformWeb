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
        <el-row>
          <el-col :span="12">
            <el-form-item label="材料名称:" prop="materialId">
              <el-select v-model="state.form.materialId" placeholder="请选择" :disabled="state.title =='查看'" clearable @change="getInventory()">
                <el-option
                    v-for="item in state.materialList"
                    :key="item.id"
                    :label="item.materialName"
                    :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-button
                type="primary"
                plain
                @click="openAdd('add',{})"
            >新增材料</el-button>
          </el-col>
        </el-row>

        <el-form-item label="库存数量:">
          <el-input v-model.trim="state.originInventory" readonly placeholder="库存数量"></el-input>
        </el-form-item>
        <el-form-item label="出入库:" prop="warehousingRecordDetails">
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
          <el-table-column label="出入库" prop="recordType" align="center">
            <template #default="scope">
              <el-select clearable v-model="scope.row.recordType" :disabled="state.title =='查看'" filterable placeholder="出入库" style="width: 100%" @change="checkRemain(scope)">
                <el-option :key="1" label="入库" :value="1"/>
                <el-option :key="2" label="出库" :value="2"/>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="规格" prop="specification" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.specification"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  readonly
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="单位" prop="materialUnit" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim="scope.row.materialUnit"
                  type="textarea"
                  style="width: 100%;"
                  clearable
                  readonly
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="数量" prop="num" align="center">
            <template #default="scope">
              <el-input
                  v-model.trim.number="scope.row.num"
                  type="number"
                  style="width: 100%;"
                  clearable
                  :readonly="state.title =='查看'"
                  @input="checkRemain(scope)"
              >
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="经手人" prop="createBy" align="center">
            <template #default="scope">
              <el-select clearable v-model="scope.row.createBy" :disabled="state.title =='查看'" filterable placeholder="经手人" style="width: 100%">
                <el-option
                    v-for="item in state.userList"
                    :key="item.userId"
                    :label="item.name"
                    :value="item.name"
                />
              </el-select>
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
      <edit-dialog ref="dialogRef" @getList="getMaterials"></edit-dialog>
    </el-dialog>
  </div>
</template>
<script setup>
import {reactive, ref, toRefs, defineEmits, nextTick, onMounted} from 'vue'
import editDialog from '@/views/work/procurementPlatform/materialMng/components/editDialog.vue'
import {ElMessage} from "element-plus";
import {getToken} from "@/utils/auth";
import {listUser} from "@/api/system/user";
import {getWarehousingRecordDetail, updateWarehousingRecord} from "@/api/outsourcingCooperate/outsourcingCooperate";
import {getMaterialList} from "@/api/outsourcingCooperate/outsourcingCooperate";
import useUserStore from "@/store/modules/user";
const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()
const dialogRef = ref();
const checkList = (rule, value, callback) => {
  if (state.form.warehousingRecordDetails.length == 0) {
    callback(new Error('出入库不可为空'))
  } else {
    callback()
  }
}
const userStore = useUserStore()
const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    materialId: null,
    recordName: '',
    inventory: null,
    warehousingRecordDetails: [],
    delDetails: []
  },
  oldDeviceList: [],
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    materialId: [{ required: true, message: '请选择材料',  trigger: 'blur' }],
    warehousingRecordDetails: [{ required: true, validator: checkList, trigger: 'blur' }],
  },
  isAdmin: false,
  companyList: [],
  userList: [],
  isOverNum: false,
  originInventory: 0
})
onMounted(() => {

});

const openDialog = async (type, value,companyId, isAdmin, companyList) => {
  state.isAdmin = isAdmin
  if(isAdmin){
    state.companyList = companyList
  }
  await getUserList()
  await getMaterials(companyId)
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  state.form.companyId = companyId
  if(state.title == '编辑'||state.title == '查看'){
    await getInfo(value.id)
  }
  dialogVisible.value = true
}

const openAdd = (type, value) => {
  dialogRef.value.openDialog(type, value, state.form.companyId, state.isAdmin, state.companyList );
}

const calculateInventoryExcludingCurrent = (currentRow) => {
  // if(!state.form.materialId) return 0
  let inventory = state.materialList.find(i=>i.id == state.form.materialId)?.inventory || 0;
  if(Array.isArray(state.form.warehousingRecordDetails) && state.form.warehousingRecordDetails.length>0){
    for(let i of state.form.warehousingRecordDetails){
      if(i === currentRow) continue
      if(i.recordType == 1 && i.num){
        inventory = inventory + Number(i.num);
      }
      if(i.recordType == 2 && i.num){
        inventory = inventory - Number(i.num);
      }
    }
  }
  return inventory;
}

const calculateInventory = () => {
  // if(state.form.materialId){
    let inventory = state.materialList.find(i=>i.id == state.form.materialId)?.inventory || 0
    if(Array.isArray(state.form.warehousingRecordDetails) && state.form.warehousingRecordDetails.length>0){
      for(let i of state.form.warehousingRecordDetails){
        if(i.recordType == 1 && i.num){
          inventory = inventory + Number(i.num)
        }
        if(i.recordType == 2 && i.num){
          inventory = inventory - Number(i.num)
        }
      }
    }
    state.originInventory = inventory
    if(inventory < 0){
      ElMessage.warning('库存不足，无法出库')
    }
  // }else{
  //   state.originInventory = 0
  // }
}

const checkRemain = (scope) => {
  if (scope.row.recordType === 2 && scope.row.num !== null && scope.row.num !== '') {
    const availableInventory = calculateInventoryExcludingCurrent(scope.row);
    const inputNum = Number(scope.row.num);
    if (inputNum > availableInventory) {
      ElMessage.warning(`出库数量不能大于当前库存，当前可用库存为：${availableInventory}`);
      scope.row.num = availableInventory;
    }
    calculateInventory();
  } else {
    calculateInventory();
  }
}

const getMaterials = async (companyId)=>{
  const queryParams = {
    pageNum: 1,
    pageSize: 999,
    companyId: companyId
  }
  const res = await getMaterialList(queryParams)
  if (res.code == 200) {
    state.materialList = res.data.list?res.data.list:[]
  } else {
    ElMessage.warning(res.message)
  }
}

const getInventory = ()=>{
  state.form.warehousingRecordDetails = []
  // state.form.warehousingRecordDetails = state.form.warehousingRecordDetails.map(i=>{
  //   return {
  //     ...i,
  //     specification: state.materialList.find(i=>i.id == state.form.materialId)?.specification,
  //     materialUnit: state.materialList.find(i=>i.id == state.form.materialId)?.materialUnit
  //   }
  // })
  calculateInventory()
}

const addLine = () => {
  const obj = {
    id: null,
    recordId: null,
    boardingTime: '',
    recordType: null,
    specification: state.materialList.find(i=>i.id == state.form.materialId)?.specification || '',
    materialUnit: state.materialList.find(i=>i.id == state.form.materialId)?.materialUnit || '',
    num: null,
    createBy: userStore.name || null,
    remark: ''
  }
  state.form.warehousingRecordDetails.push(obj)
  calculateInventory()
}

const handleDelete = (i) =>{
  state.form.warehousingRecordDetails = state.form.warehousingRecordDetails.filter((item,index) => index != i)
  calculateInventory()
}

const onSubmit = async () => {
  const valid = await superRef.value.validate();
  if(valid){
    const data = JSON.parse(JSON.stringify(state.form))
    data.recordName = state.materialList.find(i=>i.id == state.form.materialId)?.materialName
    data.inventory = state.originInventory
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
        recordType: item.recordType,
        specification: item.specification,
        materialUnit: item.materialUnit,
        num: item.num,
        createBy: item.createBy,
        remark: item.remark
      }
    })
    state.oldDeviceList = state.form.warehousingRecordDetails
  }else{
    ElMessage.warning(res.message)
  }
}

const getDeptList = async ()=>{
  state.form.materialId = null
  await getMaterials(state.form.companyId)
}

const getUserList = async ()=> {
  const res = await listUser({pageIndex: 1,pageSize: 999})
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
    materialId: null,
    recordName: '',
    inventory: null,
    warehousingRecordDetails: [],
    delDetails: []
  }
  state.originInventory = 0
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
