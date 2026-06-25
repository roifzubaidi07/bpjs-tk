import { defineStore } from 'pinia'
import { getProfile, createProfile, updateProfile } from '../api/profile'
import { uploadPhoto } from '../api/photo'
import { getWorkingExperience, updateWorkingExperience } from '../api/workingExperience'
import { getEmployments, createEmployment, deleteEmployment } from '../api/employment'
import { getEducations, createEducation, deleteEducation } from '../api/education'
import { getSkills, createSkill, deleteSkill } from '../api/skill'
import { apiToMmYyyy, mmYyyyToApi } from '../utils/date'

const PROFILE_KEY = 'cv_profile_code'

function emptyProfile() {
  return {
    wantedJobTitle: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    address: '',
    postalCode: '',
    drivingLicense: '',
    nationality: '',
    placeOfBirth: '',
    dateOfBirth: '',
    photoUrl: '',
    photoBase64: '',
  }
}

function mapEmployment(item) {
  return {
    id: item.id ?? null,
    jobTitle: item.jobTitle || '',
    employer: item.employer || '',
    startDate: apiToMmYyyy(item.startDate),
    endDate: apiToMmYyyy(item.endDate),
    city: item.city || '',
    description: item.description || '',
    isExpanded: false,
    isNew: false,
  }
}

function mapEducation(item) {
  return {
    id: item.id ?? null,
    school: item.school || '',
    degree: item.degree || '',
    startDate: apiToMmYyyy(item.startDate),
    endDate: apiToMmYyyy(item.endDate),
    city: item.city || '',
    description: item.description || '',
    isExpanded: false,
    isNew: false,
  }
}

function mapSkill(item) {
  return {
    id: item.id ?? null,
    skill: item.skill || '',
    level: item.level || 'Skillful',
    isExpanded: false,
    isNew: false,
  }
}

export const useCvStore = defineStore('cv', {
  state: () => ({
    profileCode: localStorage.getItem(PROFILE_KEY) || null,
    currentStep: 0,
    loading: false,
    savingSection: null,
    successMessage: null,
    error: null,
    profile: emptyProfile(),
    workingExperience: '',
    employments: [],
    educations: [],
    skills: [],
    hideExperienceLevel: false,
  }),

  actions: {
    setStep(index) {
      this.currentStep = index
    },

    async loadAll() {
      if (!this.profileCode) return
      this.loading = true
      this.error = null
      try {
        const [profile, summary, employment, education, skills] = await Promise.all([
          getProfile(this.profileCode),
          getWorkingExperience(this.profileCode),
          getEmployments(this.profileCode),
          getEducations(this.profileCode),
          getSkills(this.profileCode),
        ])
        this.profile = {
          ...emptyProfile(),
          ...profile,
          postalCode: profile.postalCode ?? '',
          photoBase64: '',
        }
        this.workingExperience = summary.workingExperience || ''
        this.employments = (employment.data || []).map(mapEmployment)
        this.educations = (education.data || []).map(mapEducation)
        this.skills = (skills.data || []).map(mapSkill)
      } catch (err) {
        const isNotFound =
          err.response?.status === 404 ||
          err.response?.data?.message === 'Profile not found'
        if (isNotFound) {
          localStorage.removeItem(PROFILE_KEY)
          this.profileCode = null
          this.profile = emptyProfile()
          this.workingExperience = ''
          this.employments = []
          this.educations = []
          this.skills = []
        } else {
          this.error = err.response?.data?.message || err.message || 'Failed to load data'
        }
      } finally {
        this.loading = false
      }
    },

    collapseAllEntries(listKey) {
      this[listKey].forEach((item) => {
        item.isExpanded = false
      })
    },

    addEmployment() {
      this.collapseAllEntries('employments')
      this.employments.push({
        id: null,
        jobTitle: '',
        employer: '',
        startDate: '',
        endDate: '',
        city: '',
        description: '',
        isExpanded: true,
        isNew: true,
      })
    },

    addEducation() {
      this.collapseAllEntries('educations')
      this.educations.push({
        id: null,
        school: '',
        degree: '',
        startDate: '',
        endDate: '',
        city: '',
        description: '',
        isExpanded: true,
        isNew: true,
      })
    },

    addSkill(name = '') {
      this.collapseAllEntries('skills')
      this.skills.push({
        id: null,
        skill: name,
        level: 'Skillful',
        isExpanded: true,
        isNew: true,
      })
    },

    toggleExpanded(listKey, index) {
      const expanded = this[listKey][index].isExpanded
      this.collapseAllEntries(listKey)
      this[listKey][index].isExpanded = !expanded
    },

    async removeEmployment(index) {
      const item = this.employments[index]
      if (item.id && this.profileCode) {
        await deleteEmployment(this.profileCode, item.id)
      }
      this.employments.splice(index, 1)
    },

    async removeEducation(index) {
      const item = this.educations[index]
      if (item.id && this.profileCode) {
        await deleteEducation(this.profileCode, item.id)
      }
      this.educations.splice(index, 1)
    },

    async removeSkill(index) {
      const item = this.skills[index]
      if (item.id && this.profileCode) {
        await deleteSkill(this.profileCode, item.id)
      }
      this.skills.splice(index, 1)
    },

    async saveSection(section) {
      const needsProfile = section !== 'profile'
      if (needsProfile && !this.profileCode) {
        this.error = 'Save Personal Details first before saving this section.'
        throw new Error(this.error)
      }

      const labels = {
        profile: 'Personal Details',
        summary: 'Professional Summary',
        employment: 'Employment History',
        education: 'Education',
        skills: 'Skills',
      }

      this.savingSection = section
      this.error = null
      this.successMessage = null

      try {
        if (section === 'profile') await this.saveProfile()
        if (section === 'summary') await this.saveSummary()
        if (section === 'employment') await this.saveEmployments()
        if (section === 'education') await this.saveEducations()
        if (section === 'skills') await this.saveSkills()
        this.successMessage = `${labels[section]} saved successfully.`
        setTimeout(() => {
          if (this.successMessage === `${labels[section]} saved successfully.`) {
            this.successMessage = null
          }
        }, 4000)
      } catch (err) {
        if (!this.error) {
          this.error = err.response?.data?.message || err.message || 'Failed to save'
        }
        throw err
      } finally {
        this.savingSection = null
      }
    },

    async saveAll() {
      this.loading = true
      this.error = null
      try {
        await this.saveProfile()
        await this.saveSummary()
        await this.saveEmployments()
        await this.saveEducations()
        await this.saveSkills()
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Failed to save'
        throw err
      } finally {
        this.loading = false
      }
    },

    async saveCurrentStep() {
      this.loading = true
      this.error = null
      try {
        if (this.currentStep === 0) await this.saveProfile()
        if (this.currentStep === 1) await this.saveSummary()
        if (this.currentStep === 2) await this.saveEmployments()
        if (this.currentStep === 3) await this.saveEducations()
        if (this.currentStep === 4) await this.saveSkills()
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Failed to save'
        throw err
      } finally {
        this.loading = false
      }
    },

    async saveProfile() {
      const payload = {
        wantedJobTitle: this.profile.wantedJobTitle,
        firstName: this.profile.firstName,
        lastName: this.profile.lastName,
        email: this.profile.email,
        phone: this.profile.phone,
        country: this.profile.country,
        city: this.profile.city,
        address: this.profile.address,
        postalCode: Number(this.profile.postalCode) || 0,
        drivingLicense: this.profile.drivingLicense,
        nationality: this.profile.nationality,
        placeOfBirth: this.profile.placeOfBirth,
        dateOfBirth: this.profile.dateOfBirth,
      }

      if (!this.profileCode) {
        const result = await createProfile(payload)
        this.profileCode = String(result.profileCode)
        localStorage.setItem(PROFILE_KEY, this.profileCode)
      } else {
        await updateProfile(this.profileCode, payload)
      }

      if (this.profile.photoBase64) {
        const photo = await uploadPhoto(this.profileCode, this.profile.photoBase64)
        this.profile.photoUrl = photo.photoUrl
        this.profile.photoBase64 = ''
      }
    },

    async saveSummary() {
      if (!this.profileCode) return
      await updateWorkingExperience(this.profileCode, this.workingExperience)
    },

    async saveEmployments() {
      if (!this.profileCode) return
      for (const item of this.employments.filter((e) => e.isNew)) {
        const result = await createEmployment(this.profileCode, {
          jobTitle: item.jobTitle,
          employer: item.employer,
          startDate: mmYyyyToApi(item.startDate),
          endDate: mmYyyyToApi(item.endDate),
          city: item.city,
          description: item.description,
        })
        item.id = result.id
        item.isNew = false
      }
      const refreshed = await getEmployments(this.profileCode)
      this.employments = (refreshed.data || []).map(mapEmployment)
    },

    async saveEducations() {
      if (!this.profileCode) return
      for (const item of this.educations.filter((e) => e.isNew)) {
        const result = await createEducation(this.profileCode, {
          school: item.school,
          degree: item.degree,
          startDate: mmYyyyToApi(item.startDate),
          endDate: mmYyyyToApi(item.endDate),
          city: item.city,
          description: item.description,
        })
        item.id = result.id
        item.isNew = false
      }
      const refreshed = await getEducations(this.profileCode)
      this.educations = (refreshed.data || []).map(mapEducation)
    },

    async saveSkills() {
      if (!this.profileCode) return
      for (const item of this.skills.filter((s) => s.isNew && s.skill)) {
        const level = this.hideExperienceLevel ? 'Expert' : item.level
        const result = await createSkill(this.profileCode, {
          skill: item.skill,
          level,
        })
        item.id = result.id
        item.isNew = false
      }
      const refreshed = await getSkills(this.profileCode)
      this.skills = (refreshed.data || []).map(mapSkill)
    },
  },
})
