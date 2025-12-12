<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="title"
        width="1100px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules"  label-width="150" label-position="right">
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="单位名称:" prop="companyId" v-if="state.isAdmin">
              <el-select v-model="state.form.companyId" placeholder="请选择" filterable clearable style="width: 100%" :disabled="title == '查看' || title == '编辑' || !state.isAdmin">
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
            <el-form-item label="反馈单名称:" prop="feedFrom" >
              <el-input  :disabled="title === '查看'" v-model="state.form.feedFrom" placeholder="反馈单名称"></el-input>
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
            <el-form-item label="产品名称:" prop="productName" >
              <el-input  :disabled="title === '查看'" v-model="state.form.productName" placeholder="产品名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="制造号:" prop="makeNum" >
              <el-input  :disabled="title === '查看'" v-model="state.form.makeNum" placeholder="制造号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="提供单位:" prop="offerUnit" >
              <el-input  :disabled="title === '查看'" v-model="state.form.offerUnit" placeholder="提供单位"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="型号:" prop="model" >
              <el-input  :disabled="title === '查看'" v-model="state.form.model" placeholder="型号"></el-input>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="提供方式:" prop="offerMethod" >
              <el-checkbox-group v-model="state.form.offerMethod" style="display: flex" :disabled="title === '查看'">
                <el-checkbox label="1" value="1" style="width: 25px;" >信函</el-checkbox>
                <el-checkbox label="2" value="2" style="width: 25px;">电话</el-checkbox>
                <el-checkbox label="3" value="3" style="width: 20px;">走访</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="提供日期:" prop="offerTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.offerTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="公司编号:" prop="comNum" >
              <el-input  :disabled="title === '查看'" v-model="state.form.comNum" placeholder="公司编号"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="反馈质量问题概述:" prop="feedInformation" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.feedInformation" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="责任单位拟办意见:" prop="dutyMess" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.dutyMess" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="综合办公室签名:" prop="generalSign" >
              <el-input  :disabled="title === '查看'"  v-model="state.form.generalSign" placeholder="综合办公室签名"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="generalTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.generalTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="计划处意见:" prop="planMess" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.planMess" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="生产技术部签名:" prop="productSign" >
              <el-input  :disabled="title === '查看'"  v-model="state.form.productSign" placeholder="生产技术部签名"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="productTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.productTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="处置结果:" prop="disposeMess" >
              <el-input  :disabled="title === '查看'" type="textarea" :rows="4" v-model="state.form.disposeMess" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="处置人签名:" prop="disposeSign" >
              <el-input  :disabled="title === '查看'"  v-model="state.form.disposeSign" placeholder="处置人签名"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="disposeTime" >
              <el-date-picker
                  style="width: 100%"
                  :disabled="title === '查看'"
                  v-model="state.form.disposeTime"
                  type="date"
                  placeholder="请选择日期"
                  value-format="YYYY-MM-DD"
              />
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
import {reactive, ref, toRefs} from 'vue'
import {ElMessage, ElMessageBox} from "element-plus";
import {verifyPhone} from "@/utils/validate";
import Cookies from "js-cookie";
import {addCustomer, editCustomer} from "@/api/customerList";
import {getDept} from "@/api/qualityObjectives/object";
import {getUser} from "@/api/onlineEducation/user";
import {addEnternal, editEnternal} from "@/api/external";

const dialogVisible = ref(false);
const title = ref("");
const busRef = ref();
const length = ref()
const emit = defineEmits(["getList"]);
const state = reactive({
  form: {
    id: '',
    feedFrom: "",
    number: "",
    productName: "",
    makeNum: "",
    offerUnit: "",
    offerTime: "",
    offerMethod:[],
    model: "",
    comNum: "",
    feedInformation: "",
    dutyMess: "",
    generalSign: "",
    generalTime: "",
    planMess: "",
    productSign: "",
    productTime: "",
    disposeMess: "",
    disposeSign: "",
    disposeTime: ""
  },
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    feedFrom: [{ required: true, message: '请输入反馈单名称', trigger: 'blur' }],
    // number: [{ required: true, message: '请输入编号', trigger: 'blur' }],
    // productName: [{ required: true, message: '请输入产品名称', trigger: 'blur' }],
    // makeNum: [{ required: true, message: '请输入制造号', trigger: 'blur' }],
    // offerUnit: [{ required: true, message: '请输入提供单位', trigger: 'blur' }],
    // offerTime: [{ required: true, message: '请输入提供日期', trigger: 'blur' }],
    // offerMethod: [{ required: true, message: '请输入提供方式', trigger: 'blur' }],
    // model: [{ required: true, message: '请输入型号', trigger: 'blur' }],
    // comNum: [{ required: true, message: '请输入公司编号', trigger: 'blur' }],
    // feedInformation: [{ required: true, message: '请输入反馈信息描述', trigger: 'blur' }],
    // dutyMess: [{ required: true, message: '请输入责任单位意见', trigger: 'blur' }],
    // generalSign: [{ required: true, message: '请输入综合办公室签名', trigger: 'blur' }],
    // generalTime: [{ required: true, message: '请选择签名日期', trigger: 'blur' }],
    // planMess: [{ required: true, message: '请输入计划意见', trigger: 'blur' }],
    // productSign: [{ required: true, message: '请输入生产技术部签名', trigger: 'blur' }],
    // productTime: [{ required: true, message: '请选择生产技术部签名日期', trigger: 'blur' }],
    // disposeMess:[{ required: true, message: '请输入处置结果', trigger: 'blur' }],
    // disposeSign: [{ required: true, message: '请输入处置人签名', trigger: 'blur' }],
    // disposeTime: [{ required: true, message: '请选择处置人签名日期', trigger: 'blur' }]

  },
  companyList: [],
  isAdmin: false,
  deptList: [],
  peopleList: [],
})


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
  title.value = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看' ;
  if(type === 'edit' || type === 'review') {
    state.form = JSON.parse(JSON.stringify(value));
    state.form.offerMethod = state.form.offerMethod.split(',')
    if(state.isAdmin){
      state.form.companyId = value.companyId
      state.form.companyName = value.companyName
    }
  }

  dialogVisible.value = true;
}

const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(!state.isAdmin){
    const userInfo = JSON.parse(Cookies.get('userInfo'))
    state.form.companyId = userInfo.companyId
  }
  if(valid){
    state.form.offerMethod = state.form.offerMethod.join(',')
    if(title.value === '新增'){
      const {id, ...data} = JSON.parse(JSON.stringify(state.form))
      const res = await addEnternal(data)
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
      const res = await editEnternal(data)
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

const handleClose = () => {
  busRef.value.clearValidate();
  reset();
  dialogVisible.value = false;
  emit("getList")

}

const reset = () => {
  state.form = {
    id: '',
    feedFrom: "",
    number: "",
    productName: "",
    makeNum: "",
    offerUnit: "",
    offerTime: "",
    offerMethod: [],
    model: "",
    comNum: "",
    feedInformation: "",
    dutyMess: "",
    generalSign: "",
    generalTime: "",
    planMess: "",
    productSign: "",
    productTime: "",
    disposeMess: "",
    disposeSign: "",
    disposeTime: ""
  }
  state.companyList = []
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
