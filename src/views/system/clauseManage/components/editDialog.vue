<template>
  <div class="notice">
    <el-dialog
        v-model="dialogVisible"
        :title="state.title"
        width="700px"
        :before-close="handleClose"
        :close-on-press-escape="false"
        :close-on-click-modal="false"
    >
      <el-form :model="state.form" size="default" ref="superRef" :rules="state.formRules" label-width="150px" >
        <el-form-item v-if="state.isAdmin" label="单位:" prop="companyId">
          <el-select v-model="state.form.companyId" placeholder="请选择" clearable filterable style="width: 100%" :disabled="state.title =='查看'">
            <el-option
                v-for="item in state.companyList"
                :key="item.id"
                :label="item.name"
                :value="item.id">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="条款编码:" prop="clauseNum">
          <el-input v-model.trim="state.form.clauseNum" :disabled="state.title =='查看'" placeholder="条款编码"></el-input>
        </el-form-item>
        <el-form-item label="条款内容:" prop="name">
          <el-input v-model.trim="state.form.name" :disabled="state.title =='查看'" placeholder="条款内容"></el-input>
        </el-form-item>
        <el-form-item label="审核要点:" v-if="showEditor" >
          <t-editor style="width: 500px" ref="myEditor" :toolbar="toolbar"
                    :value="state.form.points"></t-editor>
        </el-form-item>
        <el-form-item label="审核要点:" v-else>
          <div class="ql-container ql-snow" style="height: 500px;width: 100%;margin-top: 10px;">
            <div class="ql-editor">
              <div class="reviewTable" v-html="state.form.points" ></div>
            </div>
          </div>
        </el-form-item>
<!--        <el-form-item label="审核要点:" prop="points">-->
<!--          <el-input v-model.trim="state.form.points" :disabled="state.title =='查看'" placeholder="审核要点"></el-input>-->
<!--        </el-form-item>-->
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
import {updateInfoPlatforms, updateSysClause} from "@/api/staffManage/staff";
import TEditor from "@/components/Tinymce/Tinymce.vue";

const emit = defineEmits(["getList"]);
const dialogVisible = ref(false)
const superRef = ref()
const toolbar = ref('fontsizeselect | undo redo')
const showEditor = ref(true);
const state = reactive({
  title: '',
  form: {
    id: null,
    clauseNum: '',
    name: '',
    companyId: null,
    points:''
  },
  isAdmin: false,
  companyList: [],
  formRules:{
    clauseNum: [{ required: true, message: '请输入条款编码', trigger: 'blur' }],
    name: [{ required: true, message: '请输入条款内容', trigger: 'blur' }],
    companyId: [{ required: true, message: '请选择单位', trigger: 'blur' }],
  }
})
onMounted(() => {

});

const openDialog = async (type, value,companyId,isAdmin, companyList) => {
  state.isAdmin = isAdmin
  if(isAdmin){
    state.companyList = companyList
  }
  state.title = type === 'add' ? '新增' : type ==='edit' ? '编辑' : '查看'
  state.form.companyId = companyId
  showEditor.value = false
  if(state.title == '编辑'||state.title == '查看'){
    Object.keys(state.form).forEach(key => {
      if (key in value) {
        state.form[key] = value[key]
      }
    })
  }
  if (state.title === '查看') {
    showEditor.value = false

  }
  if (type === 'edit' || type === 'add') {
    showEditor.value = true;
  }
  dialogVisible.value = true
}


const onSubmit = async () => {
  state.form.points = tinyMCE.activeEditor.getContent();
  const valid = await superRef.value.validate();
  if(valid){
    let data = {}
    if(state.title == '新增'){
      data = {
        clauseNum: state.form.clauseNum,
        name: state.form.name,
        companyId: state.form.companyId,
        points:state.form.points
      }
    }else{
      data = state.form
    }
      const res = await updateSysClause(data)
      if(res.code == 200){
        ElMessage.success(res.message)
        emit('getList')
        showEditor.value = false
        handleClose()
        dialogVisible.value = false;
      }else{
        ElMessage.warning(res.message)
      }

  }
}

const handleClose = () => {
  state.form = {
    id: null,
    clauseNum: '',
    name: '',
    companyId: null,
    points:''
  }
  showEditor.value = false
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
