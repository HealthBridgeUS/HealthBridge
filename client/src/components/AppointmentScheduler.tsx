import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  clinicId: z.number({ required_error: "Please select a clinic" }),
  userId: z.string({ required_error: "User ID is required" }),
  appointmentDate: z.date({ required_error: "Please select a date and time" }),
  serviceType: z.string().min(1, { message: "Please select a service" }),
  providerName: z.string().optional(),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function AppointmentScheduler({ userId }: { userId: string }) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clinicId: undefined,
      userId: userId,
      appointmentDate: undefined,
      serviceType: "",
      providerName: "",
      notes: "",
    },
  });

  const { data: clinics, isLoading: isLoadingClinics } = useQuery({
    queryKey: ["/api/clinics"],
  });

  const { data: userAppointments, isLoading: isLoadingAppointments } = useQuery({
    queryKey: ["/api/users", userId, "appointments"],
    enabled: !!userId,
  });

  const createAppointmentMutation = useMutation({
    mutationFn: async (data: FormValues) => {
      // If a time is selected, update the appointmentDate to include the time
      if (selectedTime) {
        const [hours, minutes] = selectedTime.split(':').map(Number);
        const appointmentDate = new Date(data.appointmentDate);
        appointmentDate.setHours(hours, minutes);
        data.appointmentDate = appointmentDate;
      }

      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to schedule appointment');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", userId, "appointments"] });
      toast({
        title: "Appointment Scheduled",
        description: "Your appointment has been scheduled successfully.",
      });
      form.reset();
      setSelectedTime(null);
      setIsDialogOpen(false);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const cancelAppointmentMutation = useMutation({
    mutationFn: async (appointmentId: number) => {
      const response = await fetch(`/api/appointments/${appointmentId}/cancel`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to cancel appointment');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", userId, "appointments"] });
      toast({
        title: "Appointment Cancelled",
        description: "Your appointment has been cancelled.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const getServicesForClinic = (clinicId: number) => {
    if (!clinics) return [];
    
    const clinic = clinics.find((clinic: any) => clinic.id === clinicId);
    return clinic?.services || [];
  };

  const onSubmit = (data: FormValues) => {
    createAppointmentMutation.mutate(data);
  };

  const handleCancelAppointment = (appointmentId: number) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      cancelAppointmentMutation.mutate(appointmentId);
    }
  };

  // Generate time slots from 8 AM to 5 PM at 30-minute intervals
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 8; hour < 17; hour++) {
      const hourFormatted = hour.toString().padStart(2, '0');
      slots.push(`${hourFormatted}:00`);
      slots.push(`${hourFormatted}:30`);
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Schedule an Appointment</CardTitle>
          <CardDescription>
            Make an appointment at one of our partner clinics.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full md:w-auto">
                Schedule New Appointment
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Schedule an Appointment</DialogTitle>
                <DialogDescription>
                  Fill out the form below to schedule an appointment at a clinic.
                </DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="clinicId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Clinic</FormLabel>
                        <Select
                          onValueChange={(value) => field.onChange(Number(value))}
                          defaultValue={field.value?.toString()}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a clinic" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {isLoadingClinics ? (
                              <SelectItem value="loading" disabled>
                                Loading clinics...
                              </SelectItem>
                            ) : (
                              clinics?.map((clinic: any) => (
                                <SelectItem key={clinic.id} value={clinic.id.toString()}>
                                  {clinic.name}
                                </SelectItem>
                              ))
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="serviceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Service</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={!form.watch("clinicId")}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {form.watch("clinicId") ? (
                              getServicesForClinic(form.watch("clinicId")).map(
                                (service: any, index: number) => (
                                  <SelectItem key={index} value={service.service}>
                                    {service.service} - ${service.fee}
                                  </SelectItem>
                                )
                              )
                            ) : (
                              <SelectItem value="select-clinic" disabled>
                                Please select a clinic first
                              </SelectItem>
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="appointmentDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-full pl-3 text-left font-normal",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => 
                                  date < new Date() || 
                                  date.getDay() === 0 || 
                                  date.getDay() === 6
                                }
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormItem>
                      <FormLabel>Time</FormLabel>
                      <Select
                        onValueChange={setSelectedTime}
                        defaultValue={selectedTime || undefined}
                        disabled={!form.watch("appointmentDate")}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a time" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  </div>
                  <FormField
                    control={form.control}
                    name="providerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Provider (Optional)</FormLabel>
                        <FormControl>
                          <Input placeholder="Doctor or provider name (if known)" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Notes (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any special requirements or information for the clinic"
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Include any important details about your appointment.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button 
                      type="submit"
                      disabled={
                        createAppointmentMutation.isPending || 
                        !form.watch("clinicId") || 
                        !form.watch("serviceType") || 
                        !form.watch("appointmentDate") || 
                        !selectedTime
                      }
                    >
                      {createAppointmentMutation.isPending ? "Scheduling..." : "Schedule Appointment"}
                    </Button>
                  </DialogFooter>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Appointments</CardTitle>
          <CardDescription>
            View and manage your upcoming appointments.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoadingAppointments ? (
            <div className="text-center p-4">Loading your appointments...</div>
          ) : userAppointments && userAppointments.length > 0 ? (
            <div className="space-y-4">
              {userAppointments.map((appointment: any) => (
                <div 
                  key={appointment.id} 
                  className="border rounded-lg p-4 transition-all hover:shadow-md"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-lg">
                        {appointment.clinic?.name || "Clinic information not available"}
                      </div>
                      <div className="text-sm text-gray-500">
                        {appointment.serviceType}
                      </div>
                    </div>
                    <div className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      appointment.status === "scheduled" ? "bg-green-100 text-green-800" :
                      appointment.status === "cancelled" ? "bg-red-100 text-red-800" :
                      appointment.status === "completed" ? "bg-blue-100 text-blue-800" :
                      "bg-gray-100 text-gray-800"
                    )}>
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center text-sm">
                    <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span>
                      {format(new Date(appointment.appointmentDate), "EEEE, MMMM d, yyyy")}
                    </span>
                    <Clock className="ml-4 mr-2 h-4 w-4 text-muted-foreground" />
                    <span>
                      {format(new Date(appointment.appointmentDate), "h:mm a")}
                    </span>
                  </div>

                  {appointment.providerName && (
                    <div className="mt-1 text-sm">
                      <span className="font-medium">Provider:</span> {appointment.providerName}
                    </div>
                  )}

                  {appointment.notes && (
                    <div className="mt-2 text-sm">
                      <span className="font-medium">Notes:</span> {appointment.notes}
                    </div>
                  )}

                  {appointment.status === "scheduled" && (
                    <div className="mt-4 flex justify-end">
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => handleCancelAppointment(appointment.id)}
                        disabled={cancelAppointmentMutation.isPending}
                      >
                        Cancel Appointment
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              You don't have any appointments scheduled.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}