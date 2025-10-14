<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="title"
        width="900px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.rules"  label-position="right" label-width="170">
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="企业名称:" prop="companyId" v-if="state.isAdmin">
              <el-select v-model="state.form.companyId" placeholder="请选择" filterable clearable style="width: 100%" :disabled="title == '查看' || title == '编辑' || !state.isAdmin" @change="selectValueCom">
                <el-option
                    v-for="item in state.companyList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="记录名称:" prop="recordName" >
              <el-input  :disabled="title === '查看'" v-model="state.form.recordName" placeholder="记录名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="编号:" prop="number" >
              <el-input  :disabled="title === '查看'" v-model="state.form.number" placeholder="编号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="客户名称:" prop="clientName" >
<!--              <el-input  :disabled="title === '查看'" v-model="state.form.clientName" placeholder="客户名称"></el-input>-->
              <el-select v-model="state.form.clientName" placeholder="请选择" filterable clearable style="width: 100%" :disabled="title == '查看'" @change="selectUnitCom">
                <el-option
                    v-for="item in state.supplierList"
                    :key="item.id"
                    :label="item.customerName"
                    :value="item.customerName">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="服务时间:" prop="serverTime" >
              <el-date-picker
                  v-model="state.form.serverTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择服务时间"
                  :disabled="title === '查看'"
                  style="width: 100%"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="地址:" prop="addr" >
              <el-input  :disabled="title === '查看'" type="textarea"  v-model="state.form.addr" placeholder="地址"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="联系人:" prop="person" >
              <el-input  :disabled="title === '查看'" v-model="state.form.person" placeholder="联系人"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话:" prop="phone" >
              <el-input  :disabled="title === '查看'" v-model="state.form.phone" placeholder="联系电话"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="本次服务内容:" prop="serverMess" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.serverMess" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="对客户的使用建议:" prop="suggest" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.suggest" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24" style="margin-top: 10px">
          <el-col :span="12">
            <el-form-item label="服务人员:" prop="personId" >
              <el-select clearable v-model="state.form.personId" :disabled="title === '查看'" filterable placeholder="" style="width: 100%">
                <el-option
                    v-for="item in state.peopleList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"

                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话:" prop="serverPhone" >
              <el-input  :disabled="title === '查看'" v-model="state.form.serverPhone" placeholder="联系电话"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="您对本次服务的评价:" prop="serverEvlauate" >
              <el-radio-group v-model="state.form.serverEvlauate" :disabled="title === '查看'">
                <el-radio :label="1">非常满意</el-radio>
                <el-radio :label="2">满意</el-radio>
                <el-radio :label="3">不满意</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="您对本公司产品质量的意见:" prop="opinion" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.opinion" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="客户:" prop="custom" >
              <el-input  :disabled="title === '查看'"  v-model="state.form.custom" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer v-if="title !== '查看'">
        <span class="dialog-footer">
            <el-button @click="handleClose" size="default">取 消</el-button>
            <el-button type="primary"  @click="onSubmit" size="default" v-preReClick>确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {onMounted, reactive, ref, toRefs} from 'vue'
import Cookies from "js-cookie";
import {getCompany} from "@/api/onlineEducation/company";
import {ElMessage} from "element-plus";
import {getUser} from "@/api/onlineEducation/user";
import {getDept, getObject, getObjectPage} from "@/api/qualityObjectives/object";
import {addTable, editTable, getTargetById} from "@/api/qualityObjectives/table";
import {addNeedDiscren, editNeedDiscren} from "@/api/need/need";
import {addSales, editSales} from "@/api/afterSales";
import {verifyPhone} from "@/utils/validate";
import {getCustomerAll} from "@/api/customerList";

const dialogVisible = ref(false);
const title = ref("");
const busRef = ref();
const length = ref()
const selectPopperClass = "max-width-select";
const emit = defineEmits(["getList"]);
const dataRef = ref();
const validatePhone = (rule, value, callback)=>{
  if(value === ''){
    callback(new Error('请输入手机号'))
  }else{
    if(!verifyPhone(value)){
      callback(new Error('手机号格式有误'))
    }else{
      callback()
    }
  }
}
const state = reactive({
  form: {
    id: '',
    companyId: null,
    recordName: "",
    number: "",
    clientName: "",
    serverTime: "",
    addr: "",
    person: "",
    phone: "",
    serverMess: "",
    suggest: "",
    personId:  null,
    serverPhone: "",
    serverEvlauate: null,
    opinion: "",
    custom: ""
  },
  rules: {
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    recordName: [{ required: true, message: '请输入记录名称', trigger: 'blur' }],
    number: [{ required: true, message: '请输入编号', trigger: 'blur' }],
    clientName: [{ required: true, message: '请输入客户名称', trigger: 'blur' }],
    serverTime: [{ required: true, message: '请选择服务时间', trigger: 'blur' }],
    addr: [{ required: true, message: '请输入地址', trigger: 'blur' }],
    person: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
    phone: [{ required: true, validator: validatePhone, trigger: 'blur' }],
    serverMess: [{ required: true, message: '请输入服务内容', trigger: 'blur' }],
    suggest: [{ required: true, message: '请输入客户建议', trigger: 'blur' }],
    personId: [{ required: true, message: '请选择服务人员', trigger: 'blur' }],
    serverPhone: [{ required: true, validator: validatePhone, trigger: 'blur' }],
    serverEvlauate: [{ required: true, message: '请选择服务评价', trigger: 'blur' }],
    opinion: [{ required: true, message: '请输入意见', trigger: 'blur' }],
    custom: [{ required: true, message: '请输客户入', trigger: 'blur' }],
  },
  peopleList: [],
  isAdmin: false,
  companyList: [],
  supplierList: []
})

onMounted(() => {


});
const openDialog = async (type, value,companyList) => {
  const userInfo = JSON.parse(Cookies.get('userInfo'))
  state.isAdmin = userInfo.userType === 0;
  state.form.companyName = userInfo.companyName
  state.form.companyId = userInfo.companyId
  if(state.isAdmin){
    state.form.companyId = value.companyId
    state.form.companyName = value.companyName
    state.companyList = companyList
  }
  await getSupplier()
  title.value = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看' ;
  if(type === 'edit' || type === 'review') {
    state.form = JSON.parse(JSON.stringify(value));
    // state.form.clientName = Number(state.form.clientName)
    if(state.isAdmin){
      state.form.companyId = value.companyId
      state.form.companyName = value.companyName
    }
    state.form.serverEvlauate = Number(state.form.serverEvlauate)
  }
  await getPeopleList()
  dialogVisible.value = true;
}
const onSubmit = async () => {
  console.log('state.form',state.form)
  const valid = await busRef.value.validate();
  if(valid){
    if(title.value === '新增'){
      console.log('sta',state.form)
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await addSales(data)
      if(res.code === 200){
        ElMessage({
          type: 'success',
          message: '新增成功'
        });
      }else{
        ElMessage.warning(res.message)
      }
      emit("getList")
      busRef.value.clearValidate();
      reset();
      dialogVisible.value = false;
    }else if(title.value === '编辑'){
      const {...data} = JSON.parse(JSON.stringify(state.form))
      const res = await editSales(data)
      if(res.code === 200){
        ElMessage({
          type: 'success',
          message: '编辑成功'
        });
      }else{
        ElMessage.warning(res.message)
      }
      emit("getList")
      busRef.value.clearValidate();
      reset();
      dialogVisible.value = false;
    }
  }
}
const getSupplier = async () => {
  const param = {
    companyId: state.form.companyId,
  }
  const res = await getCustomerAll(param);
  if(res.code === 200){
    state.supplierList = res.data.data
  }else{
    ElMessage.warning(res.message)
  }
}

const getPeopleList = async ()=> {
  if(state.isAdmin && (state.form.companyId == 0 || state.form.companyId == null)){
    return
  }
  const queryParams = {
    pageNum: 1,
    pageSize: 9999,
    companyId: state.form.companyId
  }
  const res = await getUser(queryParams)
  if(res.code == 200){
    state.peopleList = res.data.list?res.data.list:[]
  }else{
    ElMessage.warning(res.message)
  }
};
const handleClose = () => {
  busRef.value.clearValidate();
  reset();
  dialogVisible.value = false;
  emit("getList")

}
const reset = () => {
  state.form = {
    id: '',
    companyId: null,
    recordName: "",
    number: "",
    clientName: "",
    serverTime: "",
    addr: "",
    person: "",
    phone: "",
    serverMess: "",
    suggest: "",
    personId:  null,
    serverPhone: "",
    serverEvlauate: null,
    opinion: "",
    custom: ""
  }
  state.companyList = []
}

const selectValueCom = (val) => {
  state.form.personId = null
  state.companyList.forEach(item => {
    if(item.name === val){
      state.form.companyId = item.id
    }
  })
  getPeopleList()
}
const selectUnitCom = (val) => {
  state.form.person = ''
  state.form.addr = ''
  state.form.phone = ''
  state.supplierList.forEach(item => {
    if(val == item.customerName){
      state.form.person = item.person
      state.form.addr = item.customerAddr
      state.form.phone = item.phone
    }
  })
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
