<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="800px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="superRef" :rules="state.formRules" label-width="150px" >
        <el-form-item v-if="state.isAdmin" label="企业：" prop="companyId">
          <el-select v-model="state.form.companyId" placeholder="请选择" clearable>
            <el-option
                v-for="item in state.companyList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="员工情况介绍:"  prop="companyRoster">
<!--          <editor v-model="state.form.companyRoster" :min-height="300"/>-->
          <t-editor style="width: 800px" ref="myEditor" :value="state.form.companyRoster" ></t-editor>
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
import {addUser, editUser, getUserById, resetPwd} from "@/api/onlineEducation/user"
import {Base64} from "js-base64"
import {getCompany} from "@/api/onlineEducation/company";
import {saveRoster, updateRoster} from "@/api/staffManage/staff";
import TEditor from "@/components/Tinymce/Tinymce.vue"
const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()
const myEditor = ref();
const state = reactive({
  title: '',
  form: {
    id: null,
    companyId: null,
    companyRoster: '',
  },
  companyList: [],
  isView: false,
  formRules:{
    companyId: [{ required: true, message: '请选择企业', trigger: 'blur' }],
    companyRoster: [{ required: true, message: '员工情况介绍', trigger: 'blur' }]
  },
  isAdmin: false,
})
const UisMounted = ref(false);
onMounted(() => {

});

const disabled = ref(false);
const userInfo = ref()
const openDialog = async (type, value, companyId, isAdmin, companyList) => {
  state.isAdmin = isAdmin
  if(isAdmin){
    state.companyList = companyList
  }
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  state.form.companyId = companyId
  if(type == 'view'){
    state.isView = true
  }else{
    state.isView = false
  }
  if(state.title == '编辑'||state.title == '查看'){
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key];
      }
    })
  }
  dialogVisible.value = true
}
const loading = ref(false)

const onSubmit = async () => {
  state.form.companyRoster = tinyMCE.activeEditor.getContent();
  const valid = await superRef.value.validate();
  if(valid){
    if(state.title == '新增'){
      const {id,...data} = state.form
      const res = await saveRoster(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }
    }else{
      const res = await updateRoster(state.form)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        handleClose()
      }else{
        ElMessage.warning(res.message)
      }
    }
  }
}


const handleClose = () => {
  state.form = {
    id: null,
    companyId: null,
    companyRoster: '',
  }
  myEditor.value.clear();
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
