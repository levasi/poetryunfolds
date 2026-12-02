import type { Meta, StoryObj } from '@nuxtjs/storybook'
import { Icon } from '@iconify/vue'
import Alert from './Alert.vue'
import AlertDescription from './AlertDescription.vue'

const meta = {
  title: 'UI/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: {
    variant: 'default',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'destructive', 'warning', 'success', 'info'],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Callout for user attention. Compose with `AlertDescription`, optional title markup (`alert__title`), and optional `#icon` slot.',
      },
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => ({
    components: { Alert, AlertDescription, Icon },
    setup() {
      return { args }
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <template #icon>
          <Icon icon="heroicons:information-circle" aria-hidden="true" />
        </template>
        <div data-slot="alert-title" class="alert__title">Funcție nouă disponibilă</div>
        <AlertDescription>
          Am adăugat suport pentru teme de culoare. Poți schimba aspectul din setările contului.
        </AlertDescription>
      </Alert>
    `,
  }),
}

export const Destructive: Story = {
  args: { variant: 'destructive' },
  render: (args) => ({
    components: { Alert, AlertDescription, Icon },
    setup() {
      return { args }
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <template #icon>
          <Icon icon="heroicons:exclamation-circle" aria-hidden="true" />
        </template>
        <div data-slot="alert-title" class="alert__title">Plata a eșuat</div>
        <AlertDescription>
          Verifică datele cardului și încearcă din nou.
        </AlertDescription>
      </Alert>
    `,
  }),
}

export const Warning: Story = {
  args: { variant: 'warning' },
  render: (args) => ({
    components: { Alert, AlertDescription, Icon },
    setup() {
      return { args }
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <template #icon>
          <Icon icon="heroicons:exclamation-triangle" aria-hidden="true" />
        </template>
        <div data-slot="alert-title" class="alert__title">Abonamentul expiră în 3 zile</div>
        <AlertDescription>
          Reînnoiește pentru a păstra accesul la funcțiile premium.
        </AlertDescription>
      </Alert>
    `,
  }),
}

export const Success: Story = {
  args: { variant: 'success' },
  render: (args) => ({
    components: { Alert, AlertDescription, Icon },
    setup() {
      return { args }
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <template #icon>
          <Icon icon="heroicons:check-circle" aria-hidden="true" />
        </template>
        <div data-slot="alert-title" class="alert__title">Cont actualizat cu succes</div>
        <AlertDescription>
          Preferințele tale de lectură au fost salvate.
        </AlertDescription>
      </Alert>
    `,
  }),
}

export const Info: Story = {
  args: { variant: 'info' },
  render: (args) => ({
    components: { Alert, AlertDescription, Icon },
    setup() {
      return { args }
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <template #icon>
          <Icon icon="heroicons:light-bulb" aria-hidden="true" />
        </template>
        <div data-slot="alert-title" class="alert__title">Sfat pentru scriere</div>
        <AlertDescription>
          Folosește dicționarul din Write pentru rime și definiții.
        </AlertDescription>
      </Alert>
    `,
  }),
}

export const DescriptionOnly: Story = {
  render: (args) => ({
    components: { Alert, AlertDescription },
    setup() {
      return { args }
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <AlertDescription>
          Doar descriere — fără titlu.
        </AlertDescription>
      </Alert>
    `,
  }),
}

export const WithAction: Story = {
  render: (args) => ({
    components: { Alert, AlertDescription, Icon },
    setup() {
      return { args }
    },
    template: `
      <Alert v-bind="args" class="max-w-md">
        <div data-slot="alert-title" class="alert__title">Modul întunecat disponibil</div>
        <AlertDescription>
          Activează-l din setările profilului pentru o experiență mai confortabilă seara.
        </AlertDescription>
        <div data-slot="alert-action" class="alert__action">
          <button type="button" class="ds-btn-secondary !px-3 !py-1.5 text-xs">
            Activează
          </button>
        </div>
      </Alert>
    `,
  }),
}

export const AllVariants: Story = {
  name: 'All variants',
  render: () => ({
    components: { Alert, AlertDescription, Icon },
    template: `
      <div class="grid w-full max-w-md items-start gap-4">
        <Alert variant="default">
          <template #icon>
            <Icon icon="heroicons:information-circle" aria-hidden="true" />
          </template>
          <div data-slot="alert-title" class="alert__title">Implicit</div>
          <AlertDescription>Mesaj informativ standard.</AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <template #icon>
            <Icon icon="heroicons:exclamation-circle" aria-hidden="true" />
          </template>
          <div data-slot="alert-title" class="alert__title">Eroare</div>
          <AlertDescription>Ceva nu a funcționat.</AlertDescription>
        </Alert>
        <Alert variant="warning">
          <template #icon>
            <Icon icon="heroicons:exclamation-triangle" aria-hidden="true" />
          </template>
          <div data-slot="alert-title" class="alert__title">Atenție</div>
          <AlertDescription>Acțiune necesară în curând.</AlertDescription>
        </Alert>
        <Alert variant="success">
          <template #icon>
            <Icon icon="heroicons:check-circle" aria-hidden="true" />
          </template>
          <div data-slot="alert-title" class="alert__title">Succes</div>
          <AlertDescription>Operațiune finalizată.</AlertDescription>
        </Alert>
        <Alert variant="info">
          <template #icon>
            <Icon icon="heroicons:light-bulb" aria-hidden="true" />
          </template>
          <div data-slot="alert-title" class="alert__title">Info</div>
          <AlertDescription>Sfat sau detaliu util.</AlertDescription>
        </Alert>
      </div>
    `,
  }),
}
