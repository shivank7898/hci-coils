import AnimatedButton, { ButtonState } from '@/components/shared/AnimatedButton';
import CustomInput from '@/components/shared/ui/CustomInput';
import React, { useMemo, useRef, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

type CoilType = 'condenser' | 'cooling' | '';

type CircuitsOption =
  | ''
  | '1 in 1 Out'
  | '2 in 2 Out'
  | '3 in 3 Out'
  | '4 in 4 Out'
  | 'specify';

type CustomCoilFormValues = {
  // Step 1
  coilType: CoilType;
  notes1: string;
  dontKnow1: boolean;

  // Step 2
  heightValue: string;
  heightUnit: 'inch' | 'mm';
  lengthValue: string;
  lengthUnit: 'inch' | 'mm';
  rows: string;
  fpi: string;
  notes2: string;
  dontKnow2: boolean;

  // Step 3
  tubeOd: '' | 'Copper Tube 3/8' | 'Copper Tube 7mm';
  pipeType: '' | 'Smooth' | 'IGT';
  finType: '' | 'HYDROPHILIC BLUE COATED' | 'ALUMINIUM FIN BARE';
  notes3: string;
  dontKnow3: boolean;

  // Step 4
  endplate: string;
  notes4: string;
  dontKnow4: boolean;

  // Step 5
  circuits: CircuitsOption;
  customCircuits: string;
  notes5: string;
  dontKnow5: boolean;

  // Step 6
  headerSize: string;
  dischargeHeader: string;
  liquidHeader: string;
  suctionHeader: string;
  notes6: string;
  dontKnow6: boolean;

  // Step 7
  distributor_holes: string;
  distributor_inlet: string;
  notes7: string;
  dontKnow7: boolean;
};

const TOTAL_STEPS = 8;

function StepIndicator({
  currentStep,
  visibleSteps,
}: {
  currentStep: number;
  visibleSteps: number[];
}) {
  const steps = [
    { step: 1, label: 'Coil Type' },
    { step: 2, label: 'Dimensions' },
    { step: 3, label: 'Materials' },
    { step: 4, label: 'Endplate' },
    { step: 5, label: 'Circuits' },
    { step: 6, label: 'Header' },
    { step: 7, label: 'Distributor' },
    { step: 8, label: 'Review' },
  ];

  return (
    <View className="flex-row justify-between mb-6 relative">
      <View className="absolute left-0 right-0 top-1/2 h-px bg-default/10" />
      {steps.map(({ step, label }) => {
        if (!visibleSteps.includes(step)) return null;
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <View key={step} className="items-center flex-1">
            <View
              className={[
                'w-10 h-10 rounded-full border-2 items-center justify-center z-10',
                isActive
                  ? 'bg-accent border-accent'
                  : isCompleted
                  ? 'bg-emerald-500 border-emerald-500'
                  : 'bg-background border-default/30',
              ].join(' ')}
            >
              <Text
                className={[
                  'font-heading text-xs',
                  isActive || isCompleted ? 'text-white' : 'text-muted',
                ].join(' ')}
              >
                {step}
              </Text>
            </View>
            <Text className="mt-2 text-[11px] font-body text-muted text-center">
              {label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

export default function CustomCoilsScreen() {
  const {
    control,
    handleSubmit,
    watch,
    trigger,
    getValues,
  } = useForm<CustomCoilFormValues>({
    defaultValues: {
      // Step 1
      coilType: '',
      notes1: '',
      dontKnow1: false,
      // Step 2
      heightValue: '',
      heightUnit: 'inch',
      lengthValue: '',
      lengthUnit: 'inch',
      rows: '',
      fpi: '',
      notes2: '',
      dontKnow2: false,
      // Step 3
      tubeOd: '',
      pipeType: '',
      finType: '',
      notes3: '',
      dontKnow3: false,
      // Step 4
      endplate: '',
      notes4: '',
      dontKnow4: false,
      // Step 5
      circuits: '',
      customCircuits: '',
      notes5: '',
      dontKnow5: false,
      // Step 6
      headerSize: '',
      dischargeHeader: '',
      liquidHeader: '',
      suctionHeader: '',
      notes6: '',
      dontKnow6: false,
      // Step 7
      distributor_holes: '',
      distributor_inlet: '',
      notes7: '',
      dontKnow7: false,
    },
    mode: 'onBlur',
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [submitState, setSubmitState] = useState<ButtonState>('idle');
  const submitStateRef = useRef<ButtonState>('idle');
  const [submitError, setSubmitError] = useState<string>('');

  const coilType = watch('coilType');
  const circuits = watch('circuits');

  const skipDistributor = useMemo(() => coilType !== 'cooling', [coilType]);

  const skipHeaderAndDistributor = useMemo(() => {
    return !(
      circuits === '2 in 2 Out' ||
      circuits === '3 in 3 Out' ||
      circuits === '4 in 4 Out' ||
      circuits === 'specify'
    );
  }, [circuits]);

  const visibleSteps = useMemo(() => {
    const base = [1, 2, 3, 4, 5, 8];
    if (!skipHeaderAndDistributor) {
      base.splice(5, 0, 6); // after 5
      if (!skipDistributor) {
        base.splice(6, 0, 7);
      }
    }
    return base;
  }, [skipDistributor, skipHeaderAndDistributor]);

  const goToStep = async (direction: 'next' | 'prev') => {
    const ordered = visibleSteps;
    const idx = ordered.indexOf(currentStep);
    if (idx === -1) return;

    if (direction === 'next') {
      // validate current step before moving forward
      const fieldsToValidate: (keyof CustomCoilFormValues)[] = [];
      if (currentStep === 1) {
        if (!getValues('dontKnow1')) fieldsToValidate.push('coilType');
      } else if (currentStep === 2) {
        if (!getValues('dontKnow2')) {
          fieldsToValidate.push('heightValue', 'lengthValue');
        }
      } else if (currentStep === 3) {
        if (!getValues('dontKnow3')) {
          fieldsToValidate.push('tubeOd', 'pipeType', 'finType');
        }
      } else if (currentStep === 4) {
        if (!getValues('dontKnow4')) fieldsToValidate.push('endplate');
      } else if (currentStep === 5) {
        if (!getValues('dontKnow5')) {
          fieldsToValidate.push('circuits');
          if (getValues('circuits') === 'specify') {
            fieldsToValidate.push('customCircuits');
          }
        }
      } else if (currentStep === 6) {
        if (!getValues('dontKnow6')) {
          if (coilType === 'condenser') {
            fieldsToValidate.push('dischargeHeader', 'liquidHeader');
          } else if (coilType === 'cooling') {
            fieldsToValidate.push('suctionHeader');
          } else {
            fieldsToValidate.push('headerSize');
          }
        }
      } else if (currentStep === 7) {
        if (!getValues('dontKnow7')) {
          fieldsToValidate.push('distributor_holes', 'distributor_inlet');
        }
      }

      if (fieldsToValidate.length) {
        const ok = await trigger(fieldsToValidate);
        if (!ok) return;
      }

      if (idx < ordered.length - 1) {
        setCurrentStep(ordered[idx + 1]);
      }
    } else {
      if (idx > 0) {
        setCurrentStep(ordered[idx - 1]);
      }
    }
  };

  const onSubmit = (values: CustomCoilFormValues) => {
    submitStateRef.current = 'loading';
    setSubmitState('loading');
    setSubmitError('');

    // No API yet: just log and simulate success
    console.log('Custom coil configuration submitted (pending API):', values);

    setTimeout(() => {
      submitStateRef.current = 'success';
      setSubmitState('success');
    }, 400);
  };

  const handleSubmitAnimationFinish = () => {
    const s = submitStateRef.current;
    if (s === 'success' || s === 'error') {
      submitStateRef.current = 'idle';
      setSubmitState('idle');
      // We keep user on review for now
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <View>
            <Text className="font-heading text-heading text-xl mb-2">
              Step 1: Coil Type
            </Text>
            <Text className="font-body text-muted text-sm mb-4">
              Choose the coil type you need. If you are unsure, you can mark “Don&apos;t
              know” and add notes.
            </Text>

            <Text className="font-subheading text-default text-sm mb-2">
              Coil Type
            </Text>
            <Controller
              control={control}
              name="coilType"
              rules={
                getValues('dontKnow1')
                  ? undefined
                  : { required: 'Please select a coil type' }
              }
              render={({ field: { value, onChange }, fieldState: { error } }) => (
                <>
                  <View className="flex-row gap-3 mb-2">
                    <TouchableOpacity
                      onPress={() => onChange('condenser')}
                      className={`flex-1 rounded-xl border px-3 py-3 ${
                        value === 'condenser'
                          ? 'border-accent bg-accent/10'
                          : 'border-default/20 bg-surface'
                      }`}
                      disabled={getValues('dontKnow1')}
                    >
                      <Text className="font-subheading text-sm text-default mb-1">
                        Condenser Coil
                      </Text>
                      <Text className="font-body text-[11px] text-muted">
                        For rejecting heat to ambient air.
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => onChange('cooling')}
                      className={`flex-1 rounded-xl border px-3 py-3 ${
                        value === 'cooling'
                          ? 'border-accent bg-accent/10'
                          : 'border-default/20 bg-surface'
                      }`}
                      disabled={getValues('dontKnow1')}
                    >
                      <Text className="font-subheading text-sm text-default mb-1">
                        Cooling Coil
                      </Text>
                      <Text className="font-body text-[11px] text-muted">
                        For cooling / dehumidification applications.
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {error && !getValues('dontKnow1') && (
                    <Text className="font-body text-red-500 text-xs mb-2">
                      {error.message}
                    </Text>
                  )}
                </>
              )}
            />

            <View className="flex-row items-center mb-3">
              <Controller
                control={control}
                name="dontKnow1"
                render={({ field: { value, onChange } }) => (
                  <TouchableOpacity
                    onPress={() => {
                      const next = !value;
                      onChange(next);
                      if (next) {
                        // Clear coilType when user doesn't know
                        // eslint-disable-next-line @typescript-eslint/no-floating-promises
                        trigger('coilType');
                      }
                    }}
                    className="flex-row items-center"
                    activeOpacity={0.7}
                  >
                    <View
                      className={`w-4 h-4 mr-2 rounded border ${
                        value ? 'bg-accent border-accent' : 'border-default/40'
                      }`}
                    />
                    <Text className="font-body text-xs text-default">
                      I&apos;m not sure about the coil type
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <CustomInput
              control={control}
              name="notes1"
              label="Additional notes (optional)"
              placeholder="Share any context or requirements"
              multiline
              numberOfLines={3}
            />
          </View>
        );

      case 2:
        return (
          <View>
            <Text className="font-heading text-heading text-xl mb-2">
              Step 2: Dimensions
            </Text>
            <Text className="font-body text-muted text-sm mb-4">
              Provide approximate coil dimensions. You can switch between inches and
              millimetres.
            </Text>

            <Text className="font-subheading text-default text-sm mb-1">
              Height
            </Text>
            <View className="flex-row items-center gap-3 mb-3">
              <View className="flex-1">
                <CustomInput
                  control={control}
                  name="heightValue"
                  label=""
                  placeholder="Height"
                  keyboardType="numeric"
                  rules={
                    getValues('dontKnow2')
                      ? undefined
                      : { required: 'Height is required' }
                  }
                />
              </View>
              <Controller
                control={control}
                name="heightUnit"
                render={({ field: { value, onChange } }) => (
                  <View className="flex-row bg-surface border border-default/20 rounded-lg overflow-hidden">
                    {['inch', 'mm'].map((unit) => (
                      <TouchableOpacity
                        key={unit}
                        onPress={() => onChange(unit)}
                        className={`px-3 py-2 ${
                          value === unit ? 'bg-accent/10' : ''
                        }`}
                      >
                        <Text
                          className={`font-body text-xs ${
                            value === unit ? 'text-accent' : 'text-muted'
                          }`}
                        >
                          {unit}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              />
            </View>

            <Text className="font-subheading text-default text-sm mb-1">
              Length
            </Text>
            <View className="flex-row items-center gap-3 mb-3">
              <View className="flex-1">
                <CustomInput
                  control={control}
                  name="lengthValue"
                  label=""
                  placeholder="Length"
                  keyboardType="numeric"
                  rules={
                    getValues('dontKnow2')
                      ? undefined
                      : { required: 'Length is required' }
                  }
                />
              </View>
              <Controller
                control={control}
                name="lengthUnit"
                render={({ field: { value, onChange } }) => (
                  <View className="flex-row bg-surface border border-default/20 rounded-lg overflow-hidden">
                    {['inch', 'mm'].map((unit) => (
                      <TouchableOpacity
                        key={unit}
                        onPress={() => onChange(unit)}
                        className={`px-3 py-2 ${
                          value === unit ? 'bg-accent/10' : ''
                        }`}
                      >
                        <Text
                          className={`font-body text-xs ${
                            value === unit ? 'text-accent' : 'text-muted'
                          }`}
                        >
                          {unit}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              />
            </View>

            <CustomInput
              control={control}
              name="rows"
              label="Number of Rows (optional)"
              placeholder="e.g. 4"
              keyboardType="numeric"
            />

            <CustomInput
              control={control}
              name="fpi"
              label="Fins per inch (FPI) (optional)"
              placeholder="e.g. 12"
              keyboardType="numeric"
            />

            <View className="flex-row items-center mb-3">
              <Controller
                control={control}
                name="dontKnow2"
                render={({ field: { value, onChange } }) => (
                  <TouchableOpacity
                    onPress={() => onChange(!value)}
                    className="flex-row items-center"
                    activeOpacity={0.7}
                  >
                    <View
                      className={`w-4 h-4 mr-2 rounded border ${
                        value ? 'bg-accent border-accent' : 'border-default/40'
                      }`}
                    />
                    <Text className="font-body text-xs text-default">
                      I&apos;m not sure about dimensions
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <CustomInput
              control={control}
              name="notes2"
              label="Additional notes (optional)"
              placeholder="Share any dimension-related details"
              multiline
              numberOfLines={3}
            />
          </View>
        );

      case 3:
        return (
          <View>
            <Text className="font-heading text-heading text-xl mb-2">
              Step 3: Materials
            </Text>
            <Text className="font-body text-muted text-sm mb-4">
              Select the tube OD, pipe type, and fin type. We&apos;ll apply basic
              compatibility rules (e.g. 7mm only with IGT).
            </Text>

            {/* Tube OD */}
            <Text className="font-subheading text-default text-sm mb-2">
              Tube OD
            </Text>
            <Controller
              control={control}
              name="tubeOd"
              rules={
                getValues('dontKnow3')
                  ? undefined
                  : { required: 'Please select tube OD' }
              }
              render={({ field: { value, onChange }, fieldState: { error } }) => (
                <>
                  <View className="flex-row gap-3 mb-2">
                    <TouchableOpacity
                      onPress={() => onChange('Copper Tube 3/8')}
                      className={`flex-1 rounded-xl border px-3 py-3 ${
                        value === 'Copper Tube 3/8'
                          ? 'border-accent bg-accent/10'
                          : 'border-default/20 bg-surface'
                      }`}
                      disabled={getValues('dontKnow3')}
                    >
                      <Text className="font-subheading text-sm text-default mb-1">
                        Copper Tube 3/8&quot;
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        // 7mm only supports IGT, clear incompatible pipe type
                        onChange('Copper Tube 7mm');
                        if (getValues('pipeType') === 'Smooth') {
                          // eslint-disable-next-line @typescript-eslint/no-floating-promises
                          trigger('pipeType');
                        }
                      }}
                      className={`flex-1 rounded-xl border px-3 py-3 ${
                        value === 'Copper Tube 7mm'
                          ? 'border-accent bg-accent/10'
                          : 'border-default/20 bg-surface'
                      }`}
                      disabled={getValues('dontKnow3')}
                    >
                      <Text className="font-subheading text-sm text-default mb-1">
                        Copper Tube 7mm
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {error && !getValues('dontKnow3') && (
                    <Text className="font-body text-red-500 text-xs mb-2">
                      {error.message}
                    </Text>
                  )}
                </>
              )}
            />

            {/* Pipe Type */}
            <Text className="font-subheading text-default text-sm mb-2">
              Pipe Type
            </Text>
            <Controller
              control={control}
              name="pipeType"
              rules={
                getValues('dontKnow3')
                  ? undefined
                  : { required: 'Please select pipe type' }
              }
              render={({ field: { value, onChange }, fieldState: { error } }) => {
                const tubeOdValue = getValues('tubeOd');
                const allowSmooth = tubeOdValue !== 'Copper Tube 7mm';
                return (
                  <>
                    <View className="flex-row gap-3 mb-2">
                      {allowSmooth && (
                        <TouchableOpacity
                          onPress={() => onChange('Smooth')}
                          className={`flex-1 rounded-xl border px-3 py-3 ${
                            value === 'Smooth'
                              ? 'border-accent bg-accent/10'
                              : 'border-default/20 bg-surface'
                          }`}
                          disabled={getValues('dontKnow3')}
                        >
                          <Text className="font-subheading text-sm text-default mb-1">
                            Smooth
                          </Text>
                        </TouchableOpacity>
                      )}
                      <TouchableOpacity
                        onPress={() => onChange('IGT')}
                        className={`flex-1 rounded-xl border px-3 py-3 ${
                          value === 'IGT'
                            ? 'border-accent bg-accent/10'
                            : 'border-default/20 bg-surface'
                        }`}
                        disabled={getValues('dontKnow3')}
                      >
                        <Text className="font-subheading text-sm text-default mb-1">
                          IGT
                        </Text>
                      </TouchableOpacity>
                    </View>
                    {error && !getValues('dontKnow3') && (
                      <Text className="font-body text-red-500 text-xs mb-2">
                        {error.message}
                      </Text>
                    )}
                  </>
                );
              }}
            />

            {/* Fin type */}
            <Text className="font-subheading text-default text-sm mb-2">
              Fin Type
            </Text>
            <Controller
              control={control}
              name="finType"
              rules={
                getValues('dontKnow3')
                  ? undefined
                  : { required: 'Please select fin type' }
              }
              render={({ field: { value, onChange }, fieldState: { error } }) => (
                <>
                  <View className="flex-row gap-3 mb-2">
                    <TouchableOpacity
                      onPress={() => onChange('HYDROPHILIC BLUE COATED')}
                      className={`flex-1 rounded-xl border px-3 py-3 ${
                        value === 'HYDROPHILIC BLUE COATED'
                          ? 'border-accent bg-accent/10'
                          : 'border-default/20 bg-surface'
                      }`}
                      disabled={getValues('dontKnow3')}
                    >
                      <Text className="font-subheading text-sm text-default mb-1">
                        Hydrophilic Blue Coated
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => onChange('ALUMINIUM FIN BARE')}
                      className={`flex-1 rounded-xl border px-3 py-3 ${
                        value === 'ALUMINIUM FIN BARE'
                          ? 'border-accent bg-accent/10'
                          : 'border-default/20 bg-surface'
                      }`}
                      disabled={getValues('dontKnow3')}
                    >
                      <Text className="font-subheading text-sm text-default mb-1">
                        Aluminium Fin Bare
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {error && !getValues('dontKnow3') && (
                    <Text className="font-body text-red-500 text-xs mb-2">
                      {error.message}
                    </Text>
                  )}
                </>
              )}
            />

            <View className="flex-row items-center mb-3">
              <Controller
                control={control}
                name="dontKnow3"
                render={({ field: { value, onChange } }) => (
                  <TouchableOpacity
                    onPress={() => onChange(!value)}
                    className="flex-row items-center"
                    activeOpacity={0.7}
                  >
                    <View
                      className={`w-4 h-4 mr-2 rounded border ${
                        value ? 'bg-accent border-accent' : 'border-default/40'
                      }`}
                    />
                    <Text className="font-body text-xs text-default">
                      I&apos;m not sure about materials
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <CustomInput
              control={control}
              name="notes3"
              label="Additional notes (optional)"
              placeholder="Share any material preferences"
              multiline
              numberOfLines={3}
            />
          </View>
        );

      case 4:
        return (
          <View>
            <Text className="font-heading text-heading text-xl mb-2">
              Step 4: Endplate Type
            </Text>
            <Text className="font-body text-muted text-sm mb-4">
              Choose the closest matching endplate style. You can refine this later with
              our team if needed.
            </Text>

            <Controller
              control={control}
              name="endplate"
              rules={
                getValues('dontKnow4')
                  ? undefined
                  : { required: 'Please select an endplate type' }
              }
              render={({ field: { value, onChange }, fieldState: { error } }) => {
                const options = [
                  'Box Type Plate with 4 Side Bending',
                  'U Type Plate with 2 Side Bending',
                  'Open Type Plate RG Model',
                  'Open Type Plate with Top/RG Model',
                  'Open Type Plate R Model',
                  'Open Type Plate with Top/R Model',
                  'Open Type Plate with Fan Shroud/RGSl',
                  '2 Side Bending Plate with Angle',
                  'Old Model',
                  'Open Type Plate with Top & Angle/OM',
                  '4 Side Bending Plate with Top & Bottom',
                  'Box Type Plate with Box Type Top & Bottom Plate',
                ];

                return (
                  <>
                    <View className="flex-row flex-wrap gap-3">
                      {options.map((opt) => {
                        const selected = value === opt;
                        return (
                          <TouchableOpacity
                            key={opt}
                            onPress={() => onChange(opt)}
                            disabled={getValues('dontKnow4')}
                            className={`rounded-xl border px-3 py-3 w-[48%] ${
                              selected
                                ? 'border-accent bg-accent/10'
                                : 'border-default/20 bg-surface'
                            }`}
                            activeOpacity={0.8}
                          >
                            <Text className="font-subheading text-xs text-default">
                              {opt}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                    {error && !getValues('dontKnow4') && (
                      <Text className="font-body text-red-500 text-xs mt-2">
                        {error.message}
                      </Text>
                    )}
                  </>
                );
              }}
            />

            <View className="flex-row items-center mb-3 mt-3">
              <Controller
                control={control}
                name="dontKnow4"
                render={({ field: { value, onChange } }) => (
                  <TouchableOpacity
                    onPress={() => onChange(!value)}
                    className="flex-row items-center"
                    activeOpacity={0.7}
                  >
                    <View
                      className={`w-4 h-4 mr-2 rounded border ${
                        value ? 'bg-accent border-accent' : 'border-default/40'
                      }`}
                    />
                    <Text className="font-body text-xs text-default">
                      I&apos;m not sure about endplate
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <CustomInput
              control={control}
              name="notes4"
              label="Additional notes (optional)"
              placeholder="Any specific mounting or support details"
              multiline
              numberOfLines={3}
            />
          </View>
        );

      case 5:
        return (
          <View>
            <Text className="font-heading text-heading text-xl mb-2">
              Step 5: Circuit Type
            </Text>
            <Text className="font-body text-muted text-sm mb-4">
              Select the number of circuits. Choose &quot;Specify&quot; if you need a
              custom configuration.
            </Text>

            <Text className="font-subheading text-default text-sm mb-2">
              Number of Circuits
            </Text>
            <Controller
              control={control}
              name="circuits"
              rules={
                getValues('dontKnow5')
                  ? undefined
                  : { required: 'Please select number of circuits' }
              }
              render={({ field: { value, onChange }, fieldState: { error } }) => {
                const options: CircuitsOption[] = [
                  '1 in 1 Out',
                  '2 in 2 Out',
                  '3 in 3 Out',
                  '4 in 4 Out',
                  'specify',
                ];

                return (
                  <>
                    <View className="flex-row flex-wrap gap-3 mb-2">
                      {options.map((opt) => {
                        const isSelected = value === opt;
                        const label =
                          opt === 'specify'
                            ? 'Specify'
                            : opt.replace('in', 'in /').replace('Out', 'Out');
                        return (
                          <TouchableOpacity
                            key={opt}
                            onPress={() => onChange(opt)}
                            className={`rounded-xl border px-3 py-2 w-[47%] ${
                              isSelected
                                ? 'border-accent bg-accent/10'
                                : 'border-default/20 bg-surface'
                            }`}
                            activeOpacity={0.8}
                            disabled={getValues('dontKnow5')}
                          >
                            <Text className="font-subheading text-xs text-default">
                              {label}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                    {error && !getValues('dontKnow5') && (
                      <Text className="font-body text-red-500 text-xs mb-2">
                        {error.message}
                      </Text>
                    )}
                  </>
                );
              }}
            />

            {/* Custom circuits */}
            {circuits === 'specify' && !getValues('dontKnow5') && (
              <CustomInput
                control={control}
                name="customCircuits"
                label="Enter custom number of circuits"
                placeholder="e.g. 6"
                keyboardType="numeric"
                rules={{
                  required: 'Please specify the number of circuits',
                }}
              />
            )}

            <View className="flex-row items-center mb-3">
              <Controller
                control={control}
                name="dontKnow5"
                render={({ field: { value, onChange } }) => (
                  <TouchableOpacity
                    onPress={() => {
                      const next = !value;
                      onChange(next);
                    }}
                    className="flex-row items-center"
                    activeOpacity={0.7}
                  >
                    <View
                      className={`w-4 h-4 mr-2 rounded border ${
                        value ? 'bg-accent border-accent' : 'border-default/40'
                      }`}
                    />
                    <Text className="font-body text-xs text-default">
                      I&apos;m not sure about circuits
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <CustomInput
              control={control}
              name="notes5"
              label="Additional notes (optional)"
              placeholder="Describe flow arrangement if needed"
              multiline
              numberOfLines={3}
            />
          </View>
        );

      case 6:
        return (
          <View>
            <Text className="font-heading text-heading text-xl mb-2">
              Step 6: Header Size
            </Text>
            <Text className="font-body text-muted text-sm mb-4">
              Header configuration depends on the coil type. Provide approximate sizes, or
              mark &quot;Don&apos;t know&quot; and share notes.
            </Text>

            {coilType === 'condenser' ? (
              <>
                <CustomInput
                  control={control}
                  name="dischargeHeader"
                  label="Discharge Header Size"
                  placeholder='e.g. 7/8"'
                  rules={
                    getValues('dontKnow6')
                      ? undefined
                      : { required: 'Discharge header is required' }
                  }
                />
                <CustomInput
                  control={control}
                  name="liquidHeader"
                  label="Liquid Line Header Size"
                  placeholder='e.g. 1/2"'
                  rules={
                    getValues('dontKnow6')
                      ? undefined
                      : { required: 'Liquid line header is required' }
                  }
                />
              </>
            ) : coilType === 'cooling' ? (
              <CustomInput
                control={control}
                name="suctionHeader"
                label="Suction Header Size"
                placeholder='e.g. 7/8"'
                rules={
                  getValues('dontKnow6')
                    ? undefined
                    : { required: 'Suction header is required' }
                }
              />
            ) : (
              <CustomInput
                control={control}
                name="headerSize"
                label="Header Size"
                placeholder='e.g. 1"'
                rules={
                  getValues('dontKnow6')
                    ? undefined
                    : { required: 'Header size is required' }
                }
              />
            )}

            <View className="flex-row items-center mb-3">
              <Controller
                control={control}
                name="dontKnow6"
                render={({ field: { value, onChange } }) => (
                  <TouchableOpacity
                    onPress={() => onChange(!value)}
                    className="flex-row items-center"
                    activeOpacity={0.7}
                  >
                    <View
                      className={`w-4 h-4 mr-2 rounded border ${
                        value ? 'bg-accent border-accent' : 'border-default/40'
                      }`}
                    />
                    <Text className="font-body text-xs text-default">
                      I&apos;m not sure about header size
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <CustomInput
              control={control}
              name="notes6"
              label="Additional notes (optional)"
              placeholder="Any extra details about header arrangement"
              multiline
              numberOfLines={3}
            />
          </View>
        );

      case 7:
        return (
          <View>
            <Text className="font-heading text-heading text-xl mb-2">
              Step 7: Distributor
            </Text>
            <Text className="font-body text-muted text-sm mb-4">
              Provide distributor hole count and inlet connection details, or mark
              &quot;Don&apos;t know&quot;.
            </Text>

            <CustomInput
              control={control}
              name="distributor_holes"
              label="Number of Holes"
              placeholder="e.g. 8"
              keyboardType="numeric"
              rules={
                getValues('dontKnow7')
                  ? undefined
                  : { required: 'Number of holes is required' }
              }
            />

            <CustomInput
              control={control}
              name="distributor_inlet"
              label="Inlet Connection"
              placeholder='e.g. 3/8"'
              rules={
                getValues('dontKnow7')
                  ? undefined
                  : { required: 'Inlet connection is required' }
              }
            />

            <View className="flex-row items-center mb-3">
              <Controller
                control={control}
                name="dontKnow7"
                render={({ field: { value, onChange } }) => (
                  <TouchableOpacity
                    onPress={() => onChange(!value)}
                    className="flex-row items-center"
                    activeOpacity={0.7}
                  >
                    <View
                      className={`w-4 h-4 mr-2 rounded border ${
                        value ? 'bg-accent border-accent' : 'border-default/40'
                      }`}
                    />
                    <Text className="font-body text-xs text-default">
                      I&apos;m not sure about distributor
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <CustomInput
              control={control}
              name="notes7"
              label="Additional notes (optional)"
              placeholder="Any extra information about distributor"
              multiline
              numberOfLines={3}
            />
          </View>
        );

      case 8: {
        const values = getValues();
        const rows: { label: string; value: string | undefined }[] = [
          {
            label: 'Coil Type',
            value: values.dontKnow1 ? "Don't know" : values.coilType || undefined,
          },
          {
            label: 'Height',
            value: values.dontKnow2
              ? "Don't know"
              : values.heightValue
              ? `${values.heightValue} ${values.heightUnit}`
              : undefined,
          },
          {
            label: 'Length',
            value: values.dontKnow2
              ? "Don't know"
              : values.lengthValue
              ? `${values.lengthValue} ${values.lengthUnit}`
              : undefined,
          },
          {
            label: 'Rows',
            value: values.rows || undefined,
          },
          {
            label: 'FPI',
            value: values.fpi || undefined,
          },
          {
            label: 'Tube OD',
            value: values.dontKnow3 ? "Don't know" : values.tubeOd || undefined,
          },
          {
            label: 'Pipe Type',
            value: values.dontKnow3 ? "Don't know" : values.pipeType || undefined,
          },
          {
            label: 'Fin Type',
            value: values.dontKnow3 ? "Don't know" : values.finType || undefined,
          },
          {
            label: 'Endplate',
            value: values.dontKnow4 ? "Don't know" : values.endplate || undefined,
          },
          {
            label: 'Circuits',
            value: values.dontKnow5
              ? "Don't know"
              : values.circuits === 'specify'
              ? `Specify: ${values.customCircuits}`
              : values.circuits || undefined,
          },
        ];

        return (
          <View>
            <Text className="font-heading text-heading text-xl mb-2">
              Step 8: Review Your Configuration
            </Text>
            <Text className="font-body text-muted text-sm mb-4">
              Please review the key details below before submitting. The team can clarify
              anything marked as &quot;Don&apos;t know&quot;.
            </Text>

            <View className="bg-surface rounded-xl border border-default/10">
              {rows.map((row) => (
                <View
                  key={row.label}
                  className="flex-row justify-between px-4 py-2 border-b border-default/5"
                >
                  <Text className="font-body text-xs text-muted mr-4">
                    {row.label}
                  </Text>
                  <Text className="font-body text-xs text-default flex-1 text-right">
                    {row.value || '—'}
                  </Text>
                </View>
              ))}
            </View>

            {submitError ? (
              <View className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <Text className="font-body text-red-600 text-xs">{submitError}</Text>
              </View>
            ) : null}

            <Text className="font-body text-xs text-muted mt-3">
              Note: Submission currently stores your configuration locally while the
              backend API is being finalized.
            </Text>
          </View>
        );
      }

      default:
        return null;
    }
  };

  const atFirstStep = currentStep === visibleSteps[0];
  const atLastStep = currentStep === visibleSteps[visibleSteps.length - 1];

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-3xl self-center">
          <Text className="font-heading text-heading text-2xl mb-1">
            Custom Coil Configuration
          </Text>
          <Text className="font-body text-muted text-sm mb-6">
            Configure a custom coil in multiple steps. You can skip technical details
            you&apos;re unsure about and leave notes instead.
          </Text>

          <StepIndicator currentStep={currentStep} visibleSteps={visibleSteps} />

          <View className="bg-surface rounded-2xl p-4 border border-default/10">
            {renderStep()}
          </View>

          {/* Navigation */}
          <View className="flex-row justify-between items-center mt-6">
            <TouchableOpacity
              disabled={atFirstStep}
              onPress={() => goToStep('prev')}
              className={`px-4 py-3 rounded-xl border ${
                atFirstStep
                  ? 'border-default/10 bg-transparent'
                  : 'border-default/20 bg-surface'
              }`}
              activeOpacity={0.8}
            >
              <Text
                className={`font-subheading text-sm ${
                  atFirstStep ? 'text-muted' : 'text-default'
                }`}
              >
                Previous
              </Text>
            </TouchableOpacity>

            {atLastStep ? (
              <AnimatedButton
                state={submitState}
                onPress={handleSubmit(onSubmit)}
                idleText="Submit Configuration"
                loadingText="Submitting..."
                style={{ minWidth: 190, height: 44 }}
                textSize="sm"
                onAnimationFinish={handleSubmitAnimationFinish}
              />
            ) : (
              <AnimatedButton
                state="idle"
                onPress={() => {
                  // eslint-disable-next-line @typescript-eslint/no-floating-promises
                  goToStep('next');
                }}
                idleText="Next"
                loadingText="Next"
                style={{ minWidth: 130, height: 44 }}
                textSize="sm"
              />
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
