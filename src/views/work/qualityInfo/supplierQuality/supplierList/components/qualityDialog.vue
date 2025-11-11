<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        title="供方质量保证能力调查表"
        width="700px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="busRef" :rules="state.formRules"   >
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="供方名称:" prop="name" >
              <el-input v-model="state.form.name"  disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="负责人或联系人:" prop="person" >
              <el-input v-model="state.form.person"  :rows="1" disabled/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="8">
            <el-form-item label="供方地址:" prop="address" >
              <el-input v-model="state.form.address" type="textarea" :rows="1" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="邮编:" prop="emil" >
              <el-input v-model="state.form.emil"  :rows="1" :disabled="title === '查看'"/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="电话/传真:" prop="phone" >
              <el-input v-model="state.form.phone"  :rows="1" disabled/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="供方主要产品:" prop="productName" >
              <el-input v-model="state.form.productName" type="textarea"  disabled/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="生产特点:" prop="trait" >
              <el-checkbox-group v-model="state.checkTraitList" style="display: flex" :disabled="title === '查看'" @change="changeCheck('trait')">
                <div v-for="(item,index) in traitList">
                  <el-checkbox :label="item.id" :key="item.id" style="margin-left: 20px;">{{item.name}}</el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="生产设备:" prop="facility" >
              <el-checkbox-group v-model="state.checkFacilityList"  style="display: flex" :disabled="title === '查看'" @change="changeCheck('facility')">
                <div v-for="(item,index) in facilityList">
                  <el-checkbox :label="item.id" :key="item.id" style="margin-left: 20px;">{{item.name}}</el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="工艺文件:" prop="craft" >
              <el-checkbox-group v-model="state.checkCraftList"  style="display: flex" :disabled="title === '查看'" @change="changeCheck('craft')">
                <div v-for="(item,index) in craftList">
                  <el-checkbox :label="item.id" :key="item.id" style="margin-left: 20px;">{{item.name}}</el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="新品开发能力:" prop="develop"  >
              <el-checkbox-group v-model="state.checkDevelopList" @change="changeCheck('develop')"  :disabled="title === '查看'" class="custom-checkbox-group">
                <div v-for="(item,index) in developList">
                  <el-checkbox :label="item.id" :key="item.id" style="margin-left: 20px;">{{item.name}}</el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="国际合作经验:" prop="teamWork" >
              <el-checkbox-group v-model="state.checkTeamWorkList"  @change="changeCheck('teamWork')" :disabled="title === '查看'"  style="display: flex" class="custom-checkbox-group">
                <div v-for="(item,index) in teamWorkList">
                  <el-checkbox :label="item.id" :key="item.id" style="margin-left: 20px;">{{item.name}}</el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="公司资质情况:" prop="qualification" >
              <el-checkbox-group v-model="state.checkQualificationList" :disabled="title === '查看'"  @change="changeCheck('qualification')"  style="display: flex" class="custom-checkbox-group">
                <div v-for="(item,index) in state.qualificationList">
                  <el-checkbox  :label="item.id" :key="item.id" style="margin-left: 20px;">
                    {{item.name}}
                    <el-input
                        :disabled="title === '查看'"
                        v-if="item.id == 8 && state.checkQualificationList.includes(8)"
                        v-model="state.form.otherQualifi"
                        style="margin-left: 5px;width: 140px"
                        placeholder="请输入其他资质情况"
                        size="small"
                    />
                    <el-date-picker
                        :disabled="title === '查看'"
                        type="date"
                        v-if="item.id == 8 && state.checkQualificationList.includes(8)"
                        v-model="state.form.otherDate"
                        style="margin-left: 5px;width: 140px"
                        placeholder="请选择日期"
                        size="small"
                        value-format="YYYY-MM-DD"
                    />
                  </el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="是否通过产品或体系认证:" prop="product" >
              <el-checkbox-group v-model="state.checkProductList" :disabled="title === '查看'" style="display: flex" @change="changeCheck('product')" class="custom-checkbox-group">
                <div v-for="(item,index) in state.productList">
                  <el-checkbox :label="item.id" :key="item.id" style="margin-left: 20px;">
                    {{item.name}}
                    <el-input
                        :disabled="title === '查看'"
                        v-if="item.id == 5 && state.checkProductList.includes(5)"
                        v-model="state.form.otherProduct"
                        style="margin-left: 5px;width: 160px"
                        placeholder="请输入其他认证"
                        size="small"
                    />
                  </el-checkbox>
                </div>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="24">
            <el-form-item label="供方企业确认:" prop="companyMess" >
                <el-input v-model="state.form.companyMess" type="textarea" :rows="2" :disabled="title === '查看'"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="24">
          <el-col :span="12">
            <el-form-item label="供方负责人:" prop="chargeName" >
              <el-input v-model="state.form.chargeName"  :rows="1" :disabled="title === '查看'"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="日期:" prop="chargeTime" >
              <el-date-picker
                  :disabled="title === '查看'"
                  v-model="state.form.chargeTime"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择编制日期"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer v-if="title !== '查看'">
        <span class="dialog-footer">
            <el-button @click="handleClose" size="default">取 消</el-button>
            <el-button type="primary"   @click="onSubmit" size="default" v-preReClick>确认</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<script setup>
import {onMounted, reactive, ref, toRefs} from 'vue'
import {ElMessage} from "element-plus";
import {validEmail, verifyPhone} from "@/utils/validate";
import Cookies from "js-cookie";
import {addSupplier, editQuality, editSupplier, getPerformance, getQuality} from "@/api/supplier/supplierList";
import {getUser} from "@/api/onlineEducation/user";
import {traitList,facilityList,craftList,developList,teamWorkList} from "@/views/work/qualityInfo/supplierQuality/supplierList/components/qualityDatas";

const dialogVisible = ref(false);
const title = ref("");
const busRef = ref();
const length = ref()
const emit = defineEmits(["getList"]);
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
    name: '',
    address: '',
    product: '',
    person: '',
    phone: '',
    emil: '',
    trait: '',
    facility: '',
    craft: '',
    develop: '',
    teamWork: '',
    qualification: '',
    chargeName: '',
    chargeTime: '',
    companyMess: '',
    otherQualifi: '',
    otherDate: '',
    otherProduct: ''
  },
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    address: [{ required: true, message: '请输入地址', trigger: 'blur' }],
    phone: [{ required: true, validator: validatePhone, trigger: 'blur' }],
    people: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
    emil: [{ required: true, message: '请输入邮编', trigger: 'blur' }],
    productName: [{ required: true, message: '请输入供应产品', trigger: 'blur' }],
    name: [{ required: true, message: '请输入供方名称', trigger: 'blur' }],
    trait: [{ required: true, message: '请选择生产特点', trigger: 'blur' }],
    facility: [{ required: true, message: '请选择生产设备', trigger: 'blur' }],
    craft: [{ required: true, message: '请选择工艺文件', trigger: 'blur' }],
    develop: [{ required: true, message: '请选择新品开发能力', trigger: 'blur' }],
    teamWork: [{ required: true, message: '请选择国际合作经验', trigger: 'blur' }],
    qualification: [{ required: true, message: '请选择公司资质情况', trigger: 'blur' }],
    product: [{ required: true, message: '请选择是否通过产品或体系认证', trigger: 'blur' }],
    // chargeName: [{ required: true, message: '请输入供方负责人', trigger: 'blur' }],
    // companyMess: [{ required: true, message: '请输入供方企业确认', trigger: 'blur' }],
    // chargeTime: [{ required: true, message: '请选择日期', trigger: 'blur' }],
  },
  isAdmin: false,
  companyList: [],

  checkTraitList: [],
  checkFacilityList: [],
  checkCraftList: [],
  checkDevelopList: [],
  checkTeamWorkList: [],
  checkQualificationList: [],
  checkProductList: [],
  peopleList: [],
  qualificationList: [
    {
      id: 1,
      name: '营业执照'
    },
    {
      id: 2,
      name: '有效期内'
    },
    {
      id: 3,
      name: '有效期外'
    },
    {
      id: 4,
      name: '高新技术企业'
    },
    {
      id: 5,
      name: '有效期内'
    },
    {
      id: 6,
      name: '有效期外'
    },
    {
      id: 7,
      name: '资质代理商'
    },
    {
      id: 8,
      name: '其他资质情况:'
    },
  ],
  productList: [
    {
      id: 1,
      name: '通过产品认证'
    },
    {
      id: 2,
      name: '没有产品认证'
    },
    {
      id: 3,
      name: '通过质量体系认证'
    },
    {
      id: 4,
      name: '没有体系认证'
    },
    {
      id: 5,
      name: '其他认证（请指出具体内容）:'
    },
  ]
})

onMounted(() => {

})
const openDialog = async (type, value,companyList) => {
  title.value = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看' ;
  const userInfo = JSON.parse(Cookies.get('userInfo'))
  state.isAdmin = userInfo.userType === 0;
  state.form.companyId = value.companyId
  state.supplierSureId = value.id
  await getQualityInfo()
  state.form.name = value.supplierName
  state.form.address = value.supplierAddr
  state.form.productName = value.merito
  state.form.person = value.user
  state.form.phone = value.phone
  await   getPeopleList()
  dialogVisible.value = true;
}
const getQualityInfo = async () => {
  const param = {
    supplierSureId: state.supplierSureId
  }
  const res = await getQuality(param)
  if(res.code == 200){
    state.form = res.data
    state.checkTraitList = res.data.trait ? res.data.trait.split(',').map(i => Number(i)):[]
    state.checkFacilityList = res.data.facility ? res.data.facility.split(',').map(i => Number(i)):[]
    state.checkCraftList = res.data.craft ? res.data.craft.split(',').map(i => Number(i)):[]
    state.checkDevelopList = res.data.develop ? res.data.develop.split(',').map(i => Number(i)):[]
    state.checkTeamWorkList = res.data.teamWork ? res.data.teamWork.split(',').map(i => Number(i)):[]
    state.checkQualificationList = res.data.qualification ? res.data.qualification.split(',').map(i => Number(i)):[]
    state.checkProductList = res.data.product ? res.data.product.split(',').map(i => Number(i)):[]
  }else {
    ElMessage.warning(res.message)
  }
}
const onSubmit = async () => {
  const valid = await busRef.value.validate();
  if(valid){
    if(title.value === '编辑'){
      const {...data} = JSON.parse(JSON.stringify(state.form))
      const res = await editQuality(data)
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
const getPeopleList = async ()=> {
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
const changeCheck = (type) => {
  switch (type) {
    case 'trait': state.form.trait = state.checkTraitList.join(','); break;
    case 'facility': state.form.facility = state.checkFacilityList.join(','); break;
    case 'craft': state.form.craft = state.checkCraftList.join(','); break;
    case 'develop': state.form.develop = state.checkDevelopList.join(','); break;
    case 'teamWork': state.form.teamWork = state.checkTeamWorkList.join(','); break;
    case 'qualification': state.form.qualification = state.checkQualificationList.join(','); if(!state.checkQualificationList.includes(8)){state.form.otherQualifi = '' ;state.form.otherDate = '';break;}
    case 'product': state.form.product = state.checkProductList.join(',');if(!state.checkProductList.includes(5))state.form.otherProduct = ''; break;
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
    companyId: null,
    supplierName: '',
    supplierType: '',
    user: '',
    phone: '',
    emil: '',
    merito: '',
    content: '',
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
  :deep(.el-checkbox-group) {
    flex: 0 0 75%;
    box-sizing: border-box;
    padding: 5px 10px 5px 0; /* 上下间距+右侧留空 */
    margin-right: 0;
    white-space: normal; /* 允许文本换行 */
  }
  .custom-checkbox-group{
    display: flex;
    flex-wrap: wrap;
    align-items: center; /* 垂直居中 */

  }

}
</style>
